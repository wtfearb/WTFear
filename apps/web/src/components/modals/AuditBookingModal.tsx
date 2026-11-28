'use client';

import React, { useState, useEffect, useRef } from 'react';
import { getVisitorSessionId } from '../TelemetryTracker';
import { STUDIO_EMAIL } from '@/lib/site-config';
import { CloseIcon } from '../icons/ContactIcons';

interface AuditBookingModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

const AUDIT_FOCUS_AREAS = [
  'AI & RAG',
  'SaaS / Web App',
  'Backend & Scale',
  'Full-Stack Audit',
] as const;

type AuditFocusArea = (typeof AUDIT_FOCUS_AREAS)[number];

interface AuditSubmissionData {
  readonly ok: boolean;
  readonly referenceId: string;
  readonly visitorEmailSent: boolean;
  readonly studioEmailSent: boolean;
}

export function AuditBookingModal({
  isOpen,
  onClose,
}: AuditBookingModalProps): React.ReactElement | null {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [focusArea, setFocusArea] = useState<AuditFocusArea>('Full-Stack Audit');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<AuditSubmissionData | null>(null);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Focus trap & Escape handler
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

  // Reset form state when modal opens
  useEffect(() => {
    if (isOpen) {
      setErrorMsg(null);
      setSubmissionResult(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedMsg = message.trim();
    if (trimmedMsg.length < 10) {
      setErrorMsg('Please briefly describe your system or bottleneck (at least 10 characters).');
      return;
    }

    setIsSubmitting(true);

    try {
      const sessionId = getVisitorSessionId();
      const sourcePage =
        typeof window !== 'undefined' ? window.location.pathname : '/';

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
          focusArea,
          bottleneckDescription: trimmedMsg,
          systemBottleneck: trimmedMsg,
          targetTimeline: 'immediate',
          sessionId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Audit intake failed. Please try again.');
      }

      const ref =
        data.referenceId ||
        (data.leadId
          ? `WTFB-2026-${String(data.leadId).slice(0, 4).toUpperCase()}`
          : `WTFB-${Date.now()}`);

      setSubmissionResult({
        ok: true,
        referenceId: ref,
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
      className="fixed inset-0 z-50 bg-[#0C0D10]/75 flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="audit-modal-title"
        className="w-full max-w-[500px] bg-[#FFFFFF] border border-[#E2E2E8] border-t-2 border-t-[#C83E1B] rounded-[2px] overflow-hidden my-auto"
      >
        {/* 1. COMPACT HEADER */}
        <div className="bg-[#FFFFFF] px-6 py-5 border-b border-[#E2E2E8] flex items-start justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-[0.12em] text-[#C83E1B]">
              &bull; ARCHITECTURE AUDIT
            </div>
            <h2
              id="audit-modal-title"
              className="text-[22px] font-semibold tracking-tight text-[#0A0A0C] mt-1"
            >
              Book an Architecture Audit
            </h2>
            <p className="text-[13px] text-[#5A5D6A] mt-0.5">
              Share what you&apos;re building&mdash;our engineers reply directly.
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

        {/* 2. BODY (CONFIRMATION OR SIMPLIFIED FORM) */}
        {submissionResult ? (
          <div className="bg-[#FFFFFF] px-6 py-6 space-y-5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#C83E1B]">
              <span className="w-2 h-2 rounded-full bg-[#C83E1B]" />
              REFERENCE // {submissionResult.referenceId}
            </div>

            <div>
              <h3 className="font-sans font-semibold text-xl text-[#0A0A0C] tracking-tight">
                Audit Request Confirmed.
              </h3>
              <p className="font-sans text-[13.5px] text-[#3F414A] mt-2 leading-relaxed">
                {submissionResult.visitorEmailSent
                  ? `We've sent a confirmation email to ${email} and notified our engineering team at ${STUDIO_EMAIL}.`
                  : `Your request is saved with our engineering team. You can also reach us directly at ${STUDIO_EMAIL}.`}
              </p>
            </div>

            <div className="p-3.5 rounded-[2px] border border-[#E2E2E8] bg-[#F9F9FB] font-mono text-[11.5px] space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#5A5D6A]">FOCUS AREA</span>
                <span className="font-bold text-[#0A0A0C]">{focusArea}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5A5D6A]">EMAIL</span>
                <span className="font-bold text-[#0A0A0C]">{email}</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#E2E2E8]">
              <a
                href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
                  `WTFearB Audit [REF: ${submissionResult.referenceId}]`
                )}`}
                className="text-[11px] font-mono text-[#5A5D6A] hover:text-[#0A0A0C] underline whitespace-nowrap"
              >
                Email {STUDIO_EMAIL} &rarr;
              </a>
              <button
                type="button"
                onClick={onClose}
                className="bg-[#0A0A0C] hover:bg-[#181A20] text-[#FFFFFF] px-4 py-2 rounded-[2px] text-[13px] font-sans font-semibold whitespace-nowrap cursor-pointer transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
            {/* Row 1 — Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="modal-audit-name"
                  className="font-sans text-[12px] font-medium text-[#3F414A] block"
                >
                  Your Name <span className="text-[#898E99] font-normal">(optional)</span>
                </label>
                <input
                  id="modal-audit-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="mt-1.5 w-full h-10 px-3 bg-[#FFFFFF] border border-[#E2E2E8] focus:border-[#0A0A0C] focus:outline-none rounded-[2px] text-[13px] text-[#0A0A0C]"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-audit-email"
                  className="font-sans text-[12px] font-medium text-[#3F414A] block"
                >
                  Email <span className="text-[#C83E1B]">*</span>
                </label>
                <input
                  id="modal-audit-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full h-10 px-3 bg-[#FFFFFF] border border-[#E2E2E8] focus:border-[#0A0A0C] focus:outline-none rounded-[2px] text-[13px] text-[#0A0A0C]"
                />
              </div>
            </div>

            {/* Row 2 — Topic Selector (Compact 2x2 grid) */}
            <div>
              <label className="font-sans text-[12px] font-medium text-[#3F414A] block">
                Topic
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {AUDIT_FOCUS_AREAS.map((area) => {
                  const isSelected = focusArea === area;
                  return (
                    <button
                      key={area}
                      type="button"
                      onClick={() => setFocusArea(area)}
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
                      <span className="whitespace-nowrap">{area}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 3 — Short Message */}
            <div>
              <label
                htmlFor="modal-audit-message"
                className="font-sans text-[12px] font-medium text-[#3F414A] block"
              >
                How can we help? <span className="text-[#C83E1B]">*</span>
              </label>
              <textarea
                id="modal-audit-message"
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us briefly what you want to build or improve..."
                className="mt-1.5 w-full px-3 py-2 bg-[#FFFFFF] border border-[#E2E2E8] focus:border-[#0A0A0C] focus:outline-none rounded-[2px] text-[13px] text-[#0A0A0C] resize-none"
              />
            </div>

            {errorMsg && (
              <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 font-mono text-[11px] rounded-[2px]">
                {errorMsg}
              </div>
            )}

            {/* Single-Line Footer */}
            <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#E2E2E8]">
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="text-[12px] font-sans text-[#5A5D6A] hover:text-[#0A0A0C] whitespace-nowrap truncate transition-colors"
              >
                Replies from {STUDIO_EMAIL}
              </a>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[13px] font-medium text-[#5A5D6A] hover:text-[#0A0A0C] px-2.5 py-2 cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="whitespace-nowrap bg-[#0A0A0C] hover:bg-[#181A20] text-[#FFFFFF] px-4 py-2 rounded-[2px] text-[13px] font-sans font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 transition-colors"
                >
                  <span>{isSubmitting ? 'Booking...' : 'Book Audit'}</span>
                  <span className="text-[#C83E1B]">&rarr;</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
