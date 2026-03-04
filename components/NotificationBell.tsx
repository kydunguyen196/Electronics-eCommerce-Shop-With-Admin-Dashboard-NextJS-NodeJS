'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { FaBell } from 'react-icons/fa6';
import { useUnreadCount } from '@/hooks/useNotifications';
import { useSession } from 'next-auth/react';

interface NotificationBellProps {
  className?: string;
}

const NotificationBell: React.FC<NotificationBellProps> = ({ className = "" }) => {
  const { data: session } = useSession();
  const { unreadCount } = useUnreadCount();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Don't show notification bell if user is not logged in
  if (!session?.user) {
    return null;
  }

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Notification Bell Button */}
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-soft)] bg-white text-[var(--text-main)] transition hover:bg-[var(--brand-50)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-300)] focus:ring-offset-1"
        aria-label={`Notifications ${unreadCount > 0 ? `(${unreadCount} unread)` : ''}`}
      >
        <FaBell className="h-[18px] w-[18px]" />

        {/* Unread Count Badge */}
        {unreadCount > 0 && (
          <span className="absolute -right-2 -top-2 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#ff4f6d] px-1 text-[10px] font-bold text-white">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Menu */}
      {isDropdownOpen && (
        <div className="absolute right-0 top-full z-50 mt-3 w-80 overflow-hidden rounded-2xl border border-[var(--line-soft)] bg-white shadow-[0_20px_45px_rgba(20,80,150,0.2)]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--line-soft)] bg-[var(--surface-2)] p-4">
            <h3 className="text-base font-semibold text-[var(--text-main)]">Notifications</h3>
            {unreadCount > 0 && (
              <span className="text-xs font-semibold text-[var(--text-muted)]">
                {unreadCount} unread
              </span>
            )}
          </div>

          {/* Quick Actions */}
          <div className="border-b border-[var(--line-soft)] p-4">
            <div className="flex space-x-2">
              <Link
                href="/notifications"
                onClick={() => setIsDropdownOpen(false)}
                className="flex-1 rounded-lg border border-[var(--brand-100)] bg-[var(--brand-50)] px-3 py-2 text-center text-sm font-medium text-[var(--brand-700)] transition-colors hover:bg-[var(--brand-100)] focus:outline-none"
              >
                View All
              </Link>

              {unreadCount > 0 && (
                <button
                  className="flex-1 rounded-lg border border-[var(--line-soft)] bg-white px-3 py-2 text-center text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-2)] focus:outline-none"
                  onClick={() => {
                    // TODO: Implement mark all as read functionality
                    setIsDropdownOpen(false);
                  }}
                >
                  Mark All Read
                </button>
              )}
            </div>
          </div>

          {/* Notification Preview */}
          <div className="max-h-64 overflow-y-auto">
            {unreadCount === 0 ? (
              <div className="p-6 text-center">
                <FaBell className="mx-auto mb-3 h-12 w-12 text-[var(--brand-100)]" />
                <p className="text-sm text-[var(--text-muted)]">No new notifications</p>
                <p className="mt-1 text-xs text-[#87a2c0]">You&apos;re all caught up!</p>
              </div>
            ) : (
              <div className="space-y-3 p-4">
                <div className="text-center">
                  <p className="mb-2 text-sm text-[var(--text-muted)]">
                    You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                  </p>
                  <Link
                    href="/notifications"
                    onClick={() => setIsDropdownOpen(false)}
                    className="inline-flex items-center rounded-full border border-[var(--brand-100)] bg-[var(--brand-50)] px-3 py-1 text-xs font-medium text-[var(--brand-700)] transition-colors hover:bg-[var(--brand-100)] focus:outline-none"
                  >
                    View in Notification Center -&gt;
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-[var(--line-soft)] bg-[var(--surface-2)] p-3">
            <Link
              href="/notifications"
              onClick={() => setIsDropdownOpen(false)}
              className="block w-full text-center text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--brand-600)]"
            >
              Go to Notification Center
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
