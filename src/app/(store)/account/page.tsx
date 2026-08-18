'use client';

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';
import AccountLayout from '@/components/account/AccountLayout';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';

function getStrength(password: string) {
  const len = password.length;
  const hasUpper = /[A-Z]/.test(password);
  const hasNum = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  if (len === 0) return { label: '', color: 'bg-gray-200', width: '0%' };
  if (len < 6) return { label: 'Weak', color: 'bg-feedback-error', width: '25%' };
  if (len < 8 || !hasUpper || !hasNum) return { label: 'Fair', color: 'bg-brand-orange', width: '50%' };
  if (len >= 8 && hasUpper && hasNum && !hasSpecial) return { label: 'Strong', color: 'bg-brand-amber', width: '75%' };
  return { label: 'Very Strong', color: 'bg-feedback-success', width: '100%' };
}

export default function AccountProfilePage() {
  const toast = useToast();
  const [profileLoading, setProfileLoading] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [newPw, setNewPw] = useState('');
  const strength = getStrength(newPw);

  const handleProfileSave = async () => {
    setProfileLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setProfileLoading(false);
    toast.success('Profile updated!');
  };

  const handlePwUpdate = async () => {
    setPwLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setPwLoading(false);
    toast.success('Password updated!');
  };

  return (
    <AccountLayout>
      <h1 className="font-heading text-[28px] font-bold text-brand-black mb-6">My Profile</h1>

      {/* Personal Info */}
      <div className="bg-white rounded-xl shadow-card p-6 mb-6">
        <h2 className="font-heading text-[20px] font-semibold text-brand-black mb-5">
          Personal Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Input label="Full Name" defaultValue="Ali Hassan" />
          <Input label="Phone" prefix="+92" defaultValue="3001234567" />
          <Input label="Email" type="email" defaultValue="ali.hassan@email.com" />
          <Input label="Date of Birth (Optional)" type="date" />
        </div>
        <Button
          variant="primary"
          className="mt-5"
          loading={profileLoading}
          onClick={handleProfileSave}
        >
          Save Changes
        </Button>
      </div>

      {/* Change Password */}
      <div className="bg-white rounded-xl shadow-card p-6">
        <h2 className="font-heading text-[20px] font-semibold text-brand-black mb-5">
          Change Password
        </h2>
        <div className="space-y-4">
          <Input
            label="Current Password"
            type={showCurrent ? 'text' : 'password'}
            placeholder="Enter current password"
            suffix={
              <button type="button" onClick={() => setShowCurrent(!showCurrent)} className="text-brand-gray">
                {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
          />
          <div>
            <Input
              label="New Password"
              type={showNew ? 'text' : 'password'}
              placeholder="Min 8 characters"
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              suffix={
                <button type="button" onClick={() => setShowNew(!showNew)} className="text-brand-gray">
                  {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
            />
            {newPw.length > 0 && (
              <div className="mt-2">
                <div className="bg-gray-100 rounded-full h-1.5 overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${strength.color}`}
                    initial={{ width: 0 }}
                    animate={{ width: strength.width }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
                <p className={`text-[12px] font-medium mt-1 ${
                  strength.label === 'Weak' ? 'text-feedback-error' :
                  strength.label === 'Fair' ? 'text-brand-orange' :
                  strength.label === 'Strong' ? 'text-brand-amber' : 'text-feedback-success'
                }`}>{strength.label}</p>
              </div>
            )}
          </div>
          <Input
            label="Confirm New Password"
            type={showConfirm ? 'text' : 'password'}
            placeholder="Repeat new password"
            suffix={
              <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="text-brand-gray">
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
          />
        </div>
        <Button variant="outline" className="mt-4" loading={pwLoading} onClick={handlePwUpdate}>
          Update Password
        </Button>
      </div>
    </AccountLayout>
  );
}
