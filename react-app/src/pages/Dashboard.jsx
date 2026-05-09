import React from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { cn } from '../utils/cn';

const recentActivity = [
  { id: 1, name: 'Rahul Sharma', company: 'ABC Pvt Ltd', initials: 'RS', date: 'OCT 24', color: 'bg-primary-fixed', textColor: 'text-on-primary-fixed' },
  { id: 2, name: 'Elena Moretti', company: 'Design Studio', initials: 'EM', date: 'OCT 22', color: 'bg-tertiary-fixed', textColor: 'text-on-tertiary-fixed' },
];

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0 }
};

export default function Dashboard() {
  return (
    <DashboardLayout>
      <motion.div 
        className="space-y-lg"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Welcome Section */}
        <section className="space-y-xs">
          <p className="font-label-caps text-label-caps text-outline uppercase tracking-wider">Welcome back</p>
          <h2 className="font-h1 text-h1 text-primary">Alex Sterling</h2>
        </section>

        {/* Primary Action */}
        <motion.section variants={itemVariants}>
          <Button 
            className="w-full p-xl flex flex-col items-center justify-center gap-md h-auto"
            variant="primary"
          >
            <div className="w-16 h-16 bg-on-secondary/10 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-[40px]">fit_screen</span>
            </div>
            <div className="text-center">
              <span className="font-h2 text-h2 block">Scan New Card</span>
              <span className="font-body-md text-body-md opacity-90">Digitize contacts instantly</span>
            </div>
          </Button>
        </motion.section>

        {/* Quick Link Grid */}
        <motion.section 
          className="grid grid-cols-3 gap-gutter"
          variants={itemVariants}
        >
          {['DIRECTORY', 'MY VCARD', 'SEARCH'].map((label, index) => {
            const icons = ['contact_page', 'qr_code_2', 'search'];
            return (
              <Card 
                key={label}
                className="p-md flex flex-col items-center gap-xs cursor-pointer active:scale-95"
              >
                <span className="material-symbols-outlined text-primary">{icons[index]}</span>
                <span className="font-label-caps text-label-caps text-on-surface-variant text-center">{label}</span>
              </Card>
            );
          })}
        </motion.section>

        {/* Recent Activity */}
        <section className="space-y-md">
          <div className="flex justify-between items-center">
            <h3 className="font-h3 text-h3 text-primary">Recent Activity</h3>
            <button className="font-label-caps text-label-caps text-on-secondary-container hover:underline">VIEW ALL</button>
          </div>
          <div className="space-y-sm">
            {recentActivity.map((contact) => (
              <motion.div key={contact.id} variants={itemVariants}>
                <Card className="p-md flex items-center gap-md border-l-4 border-secondary cursor-pointer active:scale-[0.99]">
                  <div className={cn("w-12 h-12 rounded-full flex items-center justify-center font-h3", contact.color, contact.textColor)}>
                    {contact.initials}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-h3 text-h3 text-on-surface">{contact.name}</h4>
                    <p className="font-body-md text-body-md text-on-surface-variant">{contact.company}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-label-caps text-label-caps text-outline">{contact.date}</p>
                    <span className="material-symbols-outlined text-on-surface-variant text-sm">chevron_right</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Pro Tip */}
        <motion.section 
          className="bg-primary-container text-on-primary rounded-xl p-md flex items-start gap-md"
          variants={itemVariants}
        >
          <span className="material-symbols-outlined text-secondary-fixed">info</span>
          <div className="space-y-xs">
            <p className="font-body-md text-body-md font-semibold">Pro Tip</p>
            <p className="font-body-sm text-body-sm text-on-primary-container">Ensure good lighting when scanning business cards for 99% OCR accuracy.</p>
          </div>
        </motion.section>
      </motion.div>
    </DashboardLayout>
  );
}

// Helper function removed
