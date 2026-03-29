import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

export default function SettingsPage() {
  return (
    <div className="pt-14 min-h-screen bg-background">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-2xl sm:text-3xl font-bold mb-8">Settings</h1>

        <div className="bg-card border border-border rounded-xl p-6 space-y-6">
          <div>
            <h2 className="font-semibold text-lg mb-4">Demo Account</h2>
            <div className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input value="Hackathon Demo User" readOnly />
              </div>
              <div>
                <Label>Email</Label>
                <Input value="demo@termlease.ca" readOnly />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-semibold text-lg">Preferences</h2>
            <div>
              <Label>Preferred Contact Method</Label>
              <Input placeholder="Email" readOnly />
            </div>
            <div>
              <Label>Phone Number</Label>
              <Input placeholder="Not enabled in hackathon demo" readOnly />
            </div>
          </div>

          <Button disabled className="w-full">Disabled in demo version</Button>
        </div>
      </div>
    </div>
  );
}
