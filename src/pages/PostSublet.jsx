import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { toast } from 'sonner';
import { AnimatePresence, motion } from 'framer-motion';
import { createListing } from '@/lib/localListings';

const terms = ['Spring 2026', 'Winter 2026', 'Fall 2026', 'Spring 2027'];
const steps = ['Details', 'Contact', 'Review'];

const initialForm = {
  title: '',
  address: '',
  city: 'Waterloo, ON',
  price: '',
  term: '',
  start_date: '',
  end_date: '',
  description: '',
  images: ['https://placehold.co/900x600/e31837/ffffff?text=New+Sublet'],
  bedrooms: '',
  bathrooms: '',
  furnished: false,
  utilities_included: false,
  contact_email: '',
  contact_name: '',
};

export default function PostSublet() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const canNext = () => {
    if (step === 0) {
      return form.title && form.address && form.price && form.term && form.start_date && form.end_date;
    }
    if (step === 1) {
      return form.contact_name && form.contact_email;
    }
    return true;
  };

  const handleSubmit = () => {
    createListing({
      ...form,
      price: Number(form.price),
      bedrooms: form.bedrooms ? Number(form.bedrooms) : null,
      bathrooms: form.bathrooms ? Number(form.bathrooms) : null,
    });
    toast.success('Sublet added');
    navigate('/my-sublets');
  };

  return (
    <div className="pt-14 min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center gap-2 mb-10">
          {steps.map((label, index) => (
            <div key={label} className="flex-1 flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${index <= step ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}`}>
                {index < step ? <Check className="h-4 w-4" /> : index + 1}
              </div>
              <span className={`text-xs font-medium hidden sm:inline ${index <= step ? 'text-foreground' : 'text-muted-foreground'}`}>{label}</span>
              {index < steps.length - 1 && <div className={`flex-1 h-0.5 ${index < step ? 'bg-primary' : 'bg-muted'}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            {step === 0 && (
              <>
                <h2 className="text-2xl font-bold">Listing Details</h2>
                <div>
                  <Label>Title</Label>
                  <Input placeholder="Bright room near campus" value={form.title} onChange={(e) => update('title', e.target.value)} />
                </div>
                <div>
                  <Label>Address</Label>
                  <Input placeholder="123 Lester St, Waterloo, ON" value={form.address} onChange={(e) => update('address', e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Monthly Rent</Label>
                    <Input type="number" placeholder="850" value={form.price} onChange={(e) => update('price', e.target.value)} />
                  </div>
                  <div>
                    <Label>Term</Label>
                    <Select value={form.term} onValueChange={(value) => update('term', value)}>
                      <SelectTrigger><SelectValue placeholder="Select term" /></SelectTrigger>
                      <SelectContent>
                        {terms.map((term) => <SelectItem key={term} value={term}>{term}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Start Date</Label>
                    <Input type="date" value={form.start_date} onChange={(e) => update('start_date', e.target.value)} />
                  </div>
                  <div>
                    <Label>End Date</Label>
                    <Input type="date" value={form.end_date} onChange={(e) => update('end_date', e.target.value)} />
                  </div>
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea value={form.description} onChange={(e) => update('description', e.target.value)} rows={4} placeholder="What makes this place good for a student?" />
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h2 className="text-2xl font-bold">Features & Contact</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Bedrooms</Label>
                    <Input type="number" value={form.bedrooms} onChange={(e) => update('bedrooms', e.target.value)} />
                  </div>
                  <div>
                    <Label>Bathrooms</Label>
                    <Input type="number" value={form.bathrooms} onChange={(e) => update('bathrooms', e.target.value)} />
                  </div>
                </div>
                <div className="flex items-center justify-between py-3 px-4 rounded-lg bg-muted">
                  <Label>Furnished</Label>
                  <Switch checked={form.furnished} onCheckedChange={(value) => update('furnished', value)} />
                </div>
                <div className="flex items-center justify-between py-3 px-4 rounded-lg bg-muted">
                  <Label>Utilities Included</Label>
                  <Switch checked={form.utilities_included} onCheckedChange={(value) => update('utilities_included', value)} />
                </div>
                <div>
                  <Label>Your Name</Label>
                  <Input placeholder="Your name" value={form.contact_name} onChange={(e) => update('contact_name', e.target.value)} />
                </div>
                <div>
                  <Label>Contact Email</Label>
                  <Input type="email" placeholder="you@example.com" value={form.contact_email} onChange={(e) => update('contact_email', e.target.value)} />
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="text-2xl font-bold">Review Your Listing</h2>
                <div className="bg-card border border-border rounded-xl p-6 space-y-3">
                  <p className="font-bold text-lg">{form.title}</p>
                  <p className="text-sm text-muted-foreground">{form.address}</p>
                  <p className="text-2xl font-bold text-primary">${form.price}/mo</p>
                  <p className="text-sm">{form.term} · {form.start_date} to {form.end_date}</p>
                  <p className="text-sm text-muted-foreground">{form.description || 'No description provided.'}</p>
                  <div className="flex gap-4 text-sm flex-wrap">
                    {form.bedrooms && <span>{form.bedrooms} bed</span>}
                    {form.bathrooms && <span>{form.bathrooms} bath</span>}
                    {form.furnished && <span>Furnished</span>}
                    {form.utilities_included && <span>Utilities included</span>}
                  </div>
                  <p className="text-sm text-muted-foreground">Contact: {form.contact_name} ({form.contact_email})</p>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between mt-10">
          <Button variant="outline" onClick={() => step > 0 ? setStep((current) => current - 1) : navigate('/')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            {step > 0 ? 'Back' : 'Cancel'}
          </Button>

          {step < steps.length - 1 ? (
            <Button onClick={() => setStep((current) => current + 1)} disabled={!canNext()} className="bg-primary text-white hover:bg-primary/90 font-semibold">
              Next
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="bg-primary text-white hover:bg-primary/90 font-semibold">
              Post Sublet
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
