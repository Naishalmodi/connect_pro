import React, { useState } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { cn } from '../utils/cn';

const contacts = [
  { id: 1, name: 'Alexander Arnault', company: 'LVMH', title: 'Executive Director', initials: 'AA', color: 'bg-primary-container', textColor: 'text-on-primary-container', group: 'A' },
  { id: 2, name: 'Alice Sterling', company: 'Nexus Venture', title: 'Partner', initials: 'AS', color: 'bg-on-tertiary-fixed-variant', textColor: 'text-tertiary-fixed', group: 'A' },
  { id: 3, name: 'Benjamin Wright', company: 'CloudScale', title: 'CTO', initials: 'BW', color: 'bg-on-secondary-fixed-variant', textColor: 'text-secondary-fixed', group: 'B' },
  { id: 4, name: 'Cassandra Chen', company: 'Horizon Design', title: 'Principal', initials: 'CC', color: 'bg-primary-container', textColor: 'text-on-primary-container', group: 'C' },
  { id: 5, name: 'Curtis Hoffman', company: 'Steel Ventures', title: 'Analyst', initials: 'CH', color: 'bg-on-tertiary-fixed-variant', textColor: 'text-tertiary-fixed', group: 'C' },
];

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function ContactDirectory() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredContacts = contacts.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groups = [...new Set(filteredContacts.map(c => c.group))].sort();

  return (
    <DashboardLayout>
      <div className="flex">
        <div className="flex-1 space-y-lg">
          {/* Search Bar */}
          <div className="sticky top-16 z-40 bg-surface py-md">
            <div className="flex items-center gap-sm bg-surface-container-lowest border border-outline-variant rounded-xl px-md py-sm shadow-[0px_4px_12px_rgba(26,43,60,0.08)] focus-within:ring-2 focus-within:ring-primary transition-all duration-200">
              <span className="material-symbols-outlined text-outline">search</span>
              <input 
                type="text" 
                placeholder="Search contacts, companies..." 
                className="bg-transparent border-none focus:ring-0 w-full text-body-md placeholder:text-outline"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button size="icon" variant="ghost">
                <span className="material-symbols-outlined text-primary">filter_list</span>
              </Button>
            </div>
            {/* Quick Filters */}
            <div className="flex gap-xs mt-md overflow-x-auto no-scrollbar">
              {['Recently Added', 'Company', 'Date', 'Location'].map((filter, i) => (
                <span 
                  key={filter}
                  className={cn(
                    "px-md py-1 rounded-full text-label-caps whitespace-nowrap cursor-pointer transition-colors",
                    i === 0 ? "bg-secondary-container text-on-secondary-container" : "bg-surface-variant text-on-surface-variant hover:bg-outline-variant"
                  )}
                >
                  {filter}
                </span>
              ))}
            </div>
          </div>

          {/* Contact List */}
          {groups.map(group => (
            <div key={group} className="mt-lg">
              <h2 className="text-label-caps text-outline mb-md uppercase tracking-widest px-sm">{group}</h2>
              <div className="space-y-sm">
                {filteredContacts.filter(c => c.group === group).map(contact => (
                  <motion.div 
                    key={contact.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <Card className="p-md flex items-center justify-between group hover:border-outline-variant cursor-pointer active:scale-[0.98]">
                      <div className="flex items-center gap-md">
                        <div className={cn("w-12 h-12 rounded-full flex items-center justify-center font-h3", contact.color, contact.textColor)}>
                          {contact.initials}
                        </div>
                        <div>
                          <h3 className="font-h3 text-primary">{contact.name}</h3>
                          <p className="text-body-sm text-outline">{contact.company} • {contact.title}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-sm">
                        <Button size="icon" variant="outline" className="w-10 h-10 hover:bg-secondary-container hover:text-on-secondary-container">
                          <span className="material-symbols-outlined">call</span>
                        </Button>
                        <Button size="icon" variant="outline" className="w-10 h-10 hover:bg-tertiary-fixed hover:text-on-tertiary-fixed">
                          <span className="material-symbols-outlined">mail</span>
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}

          {filteredContacts.length === 0 && (
            <div className="text-center py-xl">
              <span className="material-symbols-outlined text-outline text-6xl">search_off</span>
              <p className="text-outline mt-md">No contacts found</p>
            </div>
          )}
        </div>

        {/* Alphabetical Index (Desktop/Large Tablet) */}
        <aside className="sticky top-40 h-[calc(100vh-160px)] hidden md:flex flex-col items-center justify-start gap-xs ml-md py-xl text-outline font-label-caps text-[10px]">
          {alphabet.map(letter => (
            <a 
              key={letter} 
              href={`#${letter}`}
              className={cn(
                "hover:text-primary transition-colors",
                groups.includes(letter) && "text-primary font-bold"
              )}
            >
              {letter}
            </a>
          ))}
        </aside>
      </div>
    </DashboardLayout>
  );
}
