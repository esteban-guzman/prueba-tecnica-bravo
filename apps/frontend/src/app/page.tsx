import Link from 'next/link';
import { ArrowRight, FileText, Shield, Globe, Zap } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Multinational Credit Application System
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Streamlined credit application processing with intelligent risk evaluation 
          and real-time status tracking across multiple countries.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/applications/new" className="btn-primary">
            New Application
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          <Link href="/applications" className="btn-secondary">
            View Applications
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FeatureCard
          icon={<FileText className="h-8 w-8 text-primary-600" />}
          title="Easy Applications"
          description="Simple, country-specific application forms with real-time validation."
        />
        <FeatureCard
          icon={<Shield className="h-8 w-8 text-primary-600" />}
          title="Risk Evaluation"
          description="Automated risk scoring with configurable rules per country."
        />
        <FeatureCard
          icon={<Globe className="h-8 w-8 text-primary-600" />}
          title="Multi-Country"
          description="Support for Spain, Mexico, and Portugal with local regulations."
        />
        <FeatureCard
          icon={<Zap className="h-8 w-8 text-primary-600" />}
          title="Real-Time Updates"
          description="Live status updates via WebSocket connections."
        />
      </section>

      {/* Stats Section */}
      <section className="card p-8">
        <h2 className="text-2xl font-bold text-center mb-8">Platform Statistics</h2>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <StatCard value="3" label="Countries Supported" />
          <StatCard value="5s" label="Avg. Risk Evaluation" />
          <StatCard value="99.9%" label="Uptime SLA" />
          <StatCard value="24/7" label="Processing" />
        </div>
      </section>

      {/* Supported Countries */}
      <section className="card p-8">
        <h2 className="text-2xl font-bold text-center mb-8">Supported Countries</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <CountryCard
            flag="🇪🇸"
            name="Spain"
            currency="EUR"
            documents={['DNI', 'NIE']}
          />
          <CountryCard
            flag="🇲🇽"
            name="Mexico"
            currency="MXN"
            documents={['CURP', 'RFC']}
          />
          <CountryCard
            flag="🇵🇹"
            name="Portugal"
            currency="EUR"
            documents={['NIF', 'CC']}
          />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="card p-6 text-center">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-3xl font-bold text-primary-600">{value}</div>
      <div className="text-gray-600">{label}</div>
    </div>
  );
}

function CountryCard({
  flag,
  name,
  currency,
  documents,
}: {
  flag: string;
  name: string;
  currency: string;
  documents: string[];
}) {
  return (
    <div className="border rounded-lg p-6 text-center hover:border-primary-300 transition-colors">
      <div className="text-4xl mb-4">{flag}</div>
      <h3 className="font-semibold text-lg">{name}</h3>
      <p className="text-gray-600 text-sm mb-2">Currency: {currency}</p>
      <p className="text-gray-500 text-xs">
        Documents: {documents.join(', ')}
      </p>
    </div>
  );
}
