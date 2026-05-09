import React from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function ExecutiveSync() {
  const syncServices = [
    { name: 'Salesforce CRM', status: 'Connected', icon: 'sync', color: 'text-blue-500' },
    { name: 'HubSpot', status: 'Not Connected', icon: 'sync_disabled', color: 'text-orange-500' },
    { name: 'Google Contacts', status: 'Connected', icon: 'sync', color: 'text-green-500' },
  ];

  return (
    <DashboardLayout>
      <motion.div 
        className="space-y-lg"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <section className="space-y-xs">
          <h2 className="font-h1 text-h1 text-primary">Executive Sync</h2>
          <p className="text-body-md text-outline">Manage integrations and sync your contacts with enterprise CRMs.</p>
        </section>

        {/* Sync Status */}
        <Card className="p-lg bg-primary-container text-on-primary-container border-none">
          <div className="flex items-center gap-md">
            <div className="relative">
              <span className="material-symbols-outlined text-4xl text-secondary-fixed animate-spin-slow">sync</span>
            </div>
            <div>
              <h3 className="font-h3">Last Sync: 2 hours ago</h3>
              <p className="text-body-sm opacity-80">14 new contacts successfully exported to Salesforce.</p>
            </div>
          </div>
        </Card>

        {/* Integration List */}
        <section className="space-y-md">
          <h3 className="font-h3 text-primary">Integrations</h3>
          <div className="space-y-sm">
            {syncServices.map((service) => (
              <Card key={service.name} className="p-md flex items-center justify-between">
                <div className="flex items-center gap-md">
                  <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center">
                    <span className={`material-symbols-outlined text-2xl ${service.color}`}>{service.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-h3 text-on-surface">{service.name}</h4>
                    <p className={cn(
                      "text-body-sm font-semibold",
                      service.status === 'Connected' ? "text-on-secondary-container" : "text-outline"
                    )}>
                      {service.status}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  {service.status === 'Connected' ? 'Manage' : 'Connect'}
                </Button>
              </Card>
            ))}
          </div>
        </section>

        {/* Advanced Settings */}
        <Card className="p-lg space-y-md">
          <h3 className="font-h3 text-primary">Preferences</h3>
          <div className="flex items-center justify-between">
            <p className="font-body-md">Auto-sync after scan</p>
            <div className="w-12 h-6 bg-secondary rounded-full relative p-1 cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full absolute right-1" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <p className="font-body-md">Export original images</p>
            <div className="w-12 h-6 bg-outline-variant rounded-full relative p-1 cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full absolute left-1" />
            </div>
          </div>
        </Card>
      </motion.div>
    </DashboardLayout>
  );
}

// Inline helper for status colors
function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}
