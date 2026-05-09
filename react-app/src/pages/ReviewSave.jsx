import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function ReviewSave() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: 'Alexander Arnault',
    company: 'LVMH',
    title: 'Executive Director',
    phone: '+33 1 44 13 22 22',
    email: 'alex.a@lvmh.com',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <DashboardLayout>
      <motion.div 
        className="space-y-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <section className="space-y-xs">
          <h2 className="font-h1 text-h1 text-primary">Review Scan</h2>
          <p className="text-body-md text-outline">OCR extracted the following data. Please verify.</p>
        </section>

        {/* Card Preview */}
        <Card className="overflow-hidden">
          <div className="bg-primary aspect-[1.6/1] flex items-center justify-center p-md relative">
            {/* Mock original card image */}
            <div className="border border-white/20 p-lg text-white w-full h-full flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold">{formData.name}</h3>
                <p className="opacity-80">{formData.title}</p>
              </div>
              <div className="text-sm opacity-60">
                <p>{formData.company}</p>
                <p>{formData.email}</p>
              </div>
            </div>
            <div className="absolute top-2 right-2 bg-secondary text-on-secondary px-sm py-xs rounded-full text-[10px] font-bold">ORIGINAL</div>
          </div>
        </Card>

        {/* Editable Form */}
        <Card className="p-lg space-y-md">
          {Object.entries(formData).map(([key, value]) => (
            <div key={key} className="space-y-xs">
              <label className="text-label-caps text-outline uppercase px-sm">{key}</label>
              <input 
                type="text" 
                name={key}
                value={value}
                onChange={handleChange}
                className="w-full bg-surface-container border border-outline-variant rounded-xl px-md py-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>
          ))}
        </Card>

        {/* Actions */}
        <div className="flex flex-col gap-sm pb-lg">
          <Button variant="primary" className="w-full py-md text-lg" onClick={() => navigate('/directory')}>
            Save Contact
          </Button>
          <Button variant="outline" className="w-full" onClick={() => navigate('/scan')}>
            Retake Scan
          </Button>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
