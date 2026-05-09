import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function ContactDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data for a single contact
  const contact = {
    name: 'Alexander Arnault',
    company: 'LVMH',
    title: 'Executive Director',
    email: 'alex.a@lvmh.com',
    phone: '+33 1 44 13 22 22',
    linkedin: 'linkedin.com/in/alexarnaul',
    initials: 'AA',
    color: 'bg-primary-container',
    textColor: 'text-on-primary-container',
  };

  return (
    <DashboardLayout>
      <motion.div 
        className="space-y-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Profile Header */}
        <div className="flex flex-col items-center gap-md py-lg">
          <div className={`w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold ${contact.color} ${contact.textColor}`}>
            {contact.initials}
          </div>
          <div className="text-center">
            <h2 className="font-h1 text-h1 text-primary">{contact.name}</h2>
            <p className="text-h3 text-outline">{contact.title} at {contact.company}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-md">
          <Button variant="primary" className="gap-sm">
            <span className="material-symbols-outlined">call</span>
            Call
          </Button>
          <Button variant="outline" className="gap-sm">
            <span className="material-symbols-outlined">mail</span>
            Email
          </Button>
        </div>

        {/* Contact Info Card */}
        <Card className="p-lg space-y-lg">
          <div className="flex items-start gap-md">
            <span className="material-symbols-outlined text-primary">work</span>
            <div>
              <p className="text-label-caps text-outline uppercase">Company</p>
              <p className="font-body-lg">{contact.company}</p>
            </div>
          </div>
          <div className="flex items-start gap-md">
            <span className="material-symbols-outlined text-primary">mail</span>
            <div>
              <p className="text-label-caps text-outline uppercase">Email</p>
              <p className="font-body-lg">{contact.email}</p>
            </div>
          </div>
          <div className="flex items-start gap-md">
            <span className="material-symbols-outlined text-primary">call</span>
            <div>
              <p className="text-label-caps text-outline uppercase">Phone</p>
              <p className="font-body-lg">{contact.phone}</p>
            </div>
          </div>
        </Card>

        {/* Networking Tools */}
        <Button variant="secondary" className="w-full gap-sm py-md">
          <span className="material-symbols-outlined">public</span>
          Search on LinkedIn
        </Button>

        {/* Export Section (QR Code) */}
        <section className="space-y-md">
          <h3 className="font-h3 text-primary">Export & Share</h3>
          <Card className="p-xl flex flex-col items-center gap-md text-center">
            <div className="w-48 h-48 bg-white border-8 border-surface-container rounded-xl flex items-center justify-center">
              {/* Replace with real QR component if needed */}
              <span className="material-symbols-outlined text-8xl text-primary">qr_code_2</span>
            </div>
            <p className="text-body-md text-on-surface-variant">Scan this QR to save {contact.name.split(' ')[0]}'s vCard instantly</p>
            <Button variant="outline" className="w-full">Download vCard</Button>
          </Card>
        </section>

        {/* Management Actions */}
        <div className="flex justify-between pt-lg">
          <Button variant="ghost" className="text-error">Delete Contact</Button>
          <Button variant="ghost">Edit Details</Button>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
