export default function AuthRedirect({ title = 'Authentication' }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background pt-14 px-4">
      <div className="max-w-md w-full border border-border rounded-2xl bg-card p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold mb-3">{title}</h1>
        <p className="text-muted-foreground mb-6">
          This screen is kept for the hackathon demo, but authentication is intentionally disabled.
        </p>
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>Use the home page to browse listings.</p>
          <p>Use “Add a Sublet” to create a demo listing stored in your browser.</p>
        </div>
      </div>
    </div>
  );
}
