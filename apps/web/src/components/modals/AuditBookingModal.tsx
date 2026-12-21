'use client';

import React, { useState, useEffect, useRef } from 'react';
import { getVisitorSessionId, trackClientEvent } from '../TelemetryTracker';
import { BOOKING_LABEL, BOOKING_URL, STUDIO_EMAIL, bookingUrlFor } from '@/lib/site-config';
import { CloseIcon } from '../icons/ContactIcons';

interface AuditBookingModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

const DEMO_TOPICS = [
  'AI & RAG',
  'SaaS / Web App',
  'Backend & Scale',
  'Custom Topic',
] as const;

type DemoTopic = (typeof DEMO_TOPICS)[number];

interface AuditSubmissionData {
  readonly ok: boolean;
  readonly referenceId: string;
  readonly topicLabel: string;
  readonly visitorEmailSent: boolean;
  readonly studioEmailSent: boolean;
}

export function AuditBookingModal({
  isOpen,
  onClose,
}: AuditBookingModalProps): React.ReactElement | null {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<DemoTopic>('AI & RAG');
  const [customTopic, setCustomTopic] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<AuditSubmissionData | null>(null);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const customTopicInputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Focus trap & silent Escape handler
  useEffect(() => {
    if (isOpen) {
      triggerRef.current = document.activeElement as HTMLElement;
      closeBtnRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';

      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
        triggerRef.current?.focus();
      };
    }
  }, [isOpen, onClose]);

  // Reset transient error/confirmation state when modal opens
  useEffect(() => {
    if (isOpen) {
      setErrorMsg(null);
      setSubmissionResult(null);
    }
  }, [isOpen]);

  // Auto-focus custom topic input cleanly when selected
  useEffect(() => {
    if (isOpen && selectedTopic === 'Custom Topic') {
      customTopicInputRef.current?.focus();
    }
  }, [isOpen, selectedTopic]);

  if (!isOpen) return null;

  const resolvedTopic =
    selectedTopic === 'Custom Topic'
      ? customTopic.trim() || 'Custom Topic'
      : selectedTopic;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const sessionId = getVisitorSessionId();
      const sourcePage =
        typeof window !== 'undefined' ? window.location.pathname : '/';
      const trimmedDescription = message.trim();

      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-session-id': sessionId,
        },
        body: JSON.stringify({
          source: 'modal',
          sourcePage,
          name: name.trim() || undefined,
          email: email.trim(),
          workEmail: email.trim(),
          focusArea: resolvedTopic,
          bottleneckDescription: trimmedDescription || undefined,
          systemBottleneck: trimmedDescription || undefined,
          targetTimeline: 'immediate',
          sessionId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Demo request failed. Please try again.');
      }

      const ref =
        data.referenceId ||
        (data.leadId
          ? `WTFB-2026-${String(data.leadId).slice(0, 4).toUpperCase()}`
          : `WTFB-${Date.now()}`);

      setSubmissionResult({
        ok: true,
        referenceId: ref,
        topicLabel: resolvedTopic,
        visitorEmailSent: Boolean(data.visitorEmailSent),
        studioEmailSent: Boolean(data.studioEmailSent),
      });
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="presentation"
      className="fixed inset-0 z-50 bg-[#0C0D10]/75 flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-modal-title"
        className="w-full max-w-[460px] max-h-[90dvh] overflow-y-auto bg-[#FFFFFF] border border-[#E2E2E8] border-t-2 border-t-[#C83E1B] rounded-[2px] my-auto shadow-xl"
      >
        {/* 1. CLEAN HEADER */}
        <div className="bg-[#FFFFFF] px-6 pt-6 pb-4 border-b border-[#E2E2E8] flex items-start justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-[0.12em] text-[#C83E1B]">
              &bull; BOOK A DEMO
            </div>
            <h2
              id="demo-modal-title"
              className="text-[22px] font-semibold tracking-tight text-[#0A0A0C] mt-1"
            >
              Book a Demo
            </h2>
            <p className="text-[13px] text-[#5A5D6A] mt-1">
              Tell us what you&apos;re building&mdash;our engineers reply directly.
            </p>
            <p className="text-[13px] text-[#5A5D6A] mt-2">
              Prefer to pick a time?{' '}
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackClientEvent('cta_click', 'Booking modal: form header')}
                className="font-medium text-[#0A0A0C] underline hover:text-[#C83E1B]"
              >
                {BOOKING_LABEL} &#8599;
              </a>
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            title="Close"
            className="w-8 h-8 border border-[#E2E2E8] hover:border-[#0A0A0C] hover:bg-[#F9F9FB] rounded-[2px] flex items-center justify-center text-[#3F414A] hover:text-[#0A0A0C] transition-colors cursor-pointer shrink-0"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* 2. BODY (CONFIRMATION OR EFFORTLESS FORM) */}
        {submissionResult ? (
          <div className="bg-[#FFFFFF] px-6 py-6 space-y-5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#C83E1B]">
              <span className="w-2 h-2 rounded-full bg-[#C83E1B]" />
              REFERENCE // {submissionResult.referenceId}
            </div>

            <div>
              <h3 className="font-sans font-semibold text-xl text-[#0A0A0C] tracking-tight">
                Request received.
              </h3>
              <p className="font-sans text-[13.5px] text-[#3F414A] mt-2 leading-relaxed">
                {submissionResult.visitorEmailSent
                  ? `We've sent a confirmation email to ${email} and notified our engineering team at ${STUDIO_EMAIL}.`
                  : `Your request is saved with our engineering team. You can also reach us directly at ${STUDIO_EMAIL}.`}
              </p>
              <p className="font-sans text-[13.5px] text-[#3F414A] mt-2 leading-relaxed">
                Want to talk sooner? Pick a time that suits you on our calendar.
              </p>
              <a
                href={bookingUrlFor({ email: email.trim(), name: name.trim() || undefined })}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackClientEvent('cta_click', 'Booking modal: after request')}
                className="mt-3 inline-flex items-center gap-1.5 bg-[#C83E1B] hover:bg-[#A9341A] text-[#FFFFFF] px-5 py-2.5 rounded-[2px] text-[13px] font-sans font-medium whitespace-nowrap transition-colors"
              >
                {BOOKING_LABEL} &#8599;
              </a>
            </div>

            <div className="p-3.5 rounded-[2px] border border-[#E2E2E8] bg-[#F9F9FB] font-mono text-[11.5px] space-y-1.5">
              <div className="flex justify-between gap-2">
                <span className="text-[#5A5D6A]">TOPIC</span>
                <span className="font-bold text-[#0A0A0C] truncate">
                  {submissionResult.topicLabel}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5A5D6A]">EMAIL</span>
                <span className="font-bold text-[#0A0A0C] truncate">{email}</span>
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-[#E2E2E8]">
              <a
                href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
                  `WTFearB Demo [REF: ${submissionResult.referenceId}]`
                )}`}
                className="text-[11px] font-mono text-[#5A5D6A] hover:text-[#0A0A0C] underline whitespace-nowrap"
              >
                Email {STUDIO_EMAIL} &rarr;
              </a>
              <button
                type="button"
                onClick={onClose}
                className="bg-[#0A0A0C] hover:bg-[#1E2028] text-[#FFFFFF] px-5 py-2.5 rounded-[2px] text-[13px] font-sans font-medium whitespace-nowrap cursor-pointer transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-6 pt-5 pb-6 space-y-4">
            {/* Row 1 — Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="modal-demo-name"
                  className="font-sans text-[12px] font-medium text-[#3F414A] block"
                >
                  Name <span className="text-[#898E99] font-normal">(optional)</span>
                </label>
                <input
                  id="modal-demo-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full h-10 px-3 bg-[#FFFFFF] border border-[#E2E2E8] focus:border-[#0A0A0C] focus:outline-none rounded-[2px] text-[13px] text-[#0A0A0C]"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-demo-email"
                  className="font-sans text-[12px] font-medium text-[#3F414A] block"
                >
                  Email <span className="text-[#C83E1B]">*</span>
                </label>
                <input
                  id="modal-demo-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full h-10 px-3 bg-[#FFFFFF] border border-[#E2E2E8] focus:border-[#0A0A0C] focus:outline-none rounded-[2px] text-[13px] text-[#0A0A0C]"
                />
              </div>
            </div>

            {/* Row 2 — Topic Selector with Custom Topic Input */}
            <div>
              <label className="font-sans text-[12px] font-medium text-[#3F414A] block">
                Topic
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {DEMO_TOPICS.map((topic) => {
                  const isSelected = selectedTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      className={
                        isSelected
                          ? 'bg-[#0A0A0C] text-[#FFFFFF] border border-[#0A0A0C] rounded-[2px] px-3 py-2 text-[12.5px] font-medium flex items-center gap-2 cursor-pointer text-left transition-colors'
                          : 'bg-[#FFFFFF] text-[#3F414A] border border-[#E2E2E8] hover:border-[#0A0A0C] rounded-[2px] px-3 py-2 text-[12.5px] font-medium flex items-center gap-2 cursor-pointer text-left transition-colors'
                      }
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          isSelected ? 'bg-[#C83E1B]' : 'bg-[#E2E2E8]'
                        }`}
                      />
                      <span className="whitespace-nowrap">{topic}</span>
                    </button>
                  );
                })}
              </div>

              {selectedTopic === 'Custom Topic' && (
                <div className="mt-2.5">
                  <input
                    ref={customTopicInputRef}
                    type="text"
                    value={customTopic}
                    onChange={(e) => setCustomTopic(e.target.value)}
                    placeholder="Enter your custom topic (e.g., Mobile App, CRM Sync)..."
                    aria-label="Custom topic"
                    maxLength={80}
                    className="w-full h-10 px-3 bg-[#FFFFFF] border border-[#0A0A0C] focus:border-[#C83E1B] focus:outline-none rounded-[2px] text-[13px] text-[#0A0A0C] placeholder:text-[#8E92A0] transition-colors"
                  />
                </div>
              )}
            </div>

            {/* Row 3 — Optional Short Description */}
            <div>
              <label
                htmlFor="modal-demo-description"
                className="font-sans text-[12px] font-medium text-[#3F414A] block"
              >
                Short Description <span className="text-[#898E99] font-normal">(Optional)</span>
              </label>
              <textarea
                id="modal-demo-description"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a quick note about your idea, timeline, or goals..."
                className="mt-1.5 w-full px-3 py-2 bg-[#FFFFFF] border border-[#E2E2E8] focus:border-[#0A0A0C] focus:outline-none rounded-[2px] text-[13px] text-[#0A0A0C] placeholder:text-[#8E92A0] resize-none"
              />
            </div>

            {errorMsg && (
              <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 font-mono text-[11px] rounded-[2px]">
                {errorMsg}
              </div>
            )}

            {/* Clean Responsive Footer */}
            <div className="pt-4 border-t border-[#E2E2E8] flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="text-[11px] font-mono text-[#5A5D6A] hover:text-[#0A0A0C] whitespace-nowrap transition-colors"
              >
                Replies from {STUDIO_EMAIL}
              </a>

              <div className="flex items-center justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[13px] font-medium text-[#5A5D6A] hover:text-[#0A0A0C] px-3 py-2 cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#0A0A0C] hover:bg-[#1E2028] text-white px-5 py-2.5 rounded-[2px] text-[13px] font-medium whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 transition-colors"
                >
                  <span>{isSubmitting ? 'Booking...' : 'Book Demo'}</span>
                  <span className="text-[#C83E1B]" aria-hidden="true">
                    &rarr;
                  </span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
