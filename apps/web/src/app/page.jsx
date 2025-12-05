"use client";

import { MessageCircle, Users, Heart, Shield } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F4F6FF] to-white">
      {/* Header */}
      <header className="container mx-auto px-6 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#2F7BFF] rounded-xl flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-[#263255]">
              ConnectSimple
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="/account/signin"
              className="px-6 py-2.5 text-[#2F7BFF] font-semibold hover:text-[#1a5fd9] transition-colors"
            >
              Sign In
            </a>
            <a
              href="/account/signup"
              className="px-6 py-2.5 bg-[#2F7BFF] text-white font-semibold rounded-xl hover:bg-[#1a5fd9] transition-all shadow-lg shadow-blue-500/30"
            >
              Get Started
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-6xl font-bold text-[#263255] mb-6 leading-tight">
          Social Media Without
          <br />
          <span className="text-[#2F7BFF]">Algorithmic Manipulation</span>
        </h1>
        <p className="text-xl text-[#8FA1D4] mb-12 max-w-2xl mx-auto">
          ConnectSimple is a minimalist social media platform focused on
          meaningful connections. Share authentic moments through text and
          images without the noise of traditional social media.
        </p>
        <div className="flex items-center justify-center gap-4">
          <a
            href="/account/signup"
            className="px-8 py-4 bg-[#2F7BFF] text-white font-semibold rounded-xl hover:bg-[#1a5fd9] transition-all shadow-xl shadow-blue-500/30 text-lg"
          >
            Create Free Account
          </a>
          <a
            href="/feed"
            className="px-8 py-4 bg-white text-[#2F7BFF] font-semibold rounded-xl hover:bg-gray-50 transition-all shadow-lg text-lg border border-[#EBEEFF]"
          >
            Browse Feed
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard
            icon={<MessageCircle className="w-8 h-8 text-[#2F7BFF]" />}
            title="Chronological Feed"
            description="No algorithms. See posts from people you follow in the order they were shared."
          />
          <FeatureCard
            icon={<Users className="w-8 h-8 text-[#2F7BFF]" />}
            title="Real Connections"
            description="Follow people you care about. Build genuine relationships without viral pressure."
          />
          <FeatureCard
            icon={<Heart className="w-8 h-8 text-[#2F7BFF]" />}
            title="Authentic Content"
            description="Share text and single images. Focus on meaningful moments, not engagement metrics."
          />
          <FeatureCard
            icon={<Shield className="w-8 h-8 text-[#2F7BFF]" />}
            title="Privacy First"
            description="Transparent data practices. No hidden tracking or third-party data selling."
          />
        </div>
      </section>

      {/* Value Propositions */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-[#263255] text-center mb-16">
          Built For People Who Value
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <ValueCard
            title="Authenticity"
            description="Escape algorithmic feeds and engagement-optimized content. Share what matters to you."
          />
          <ValueCard
            title="Small Communities"
            description="Create genuine connections without viral pressure. Quality over quantity."
          />
          <ValueCard
            title="Privacy"
            description="Transparent data practices with no hidden tracking. Your data stays yours."
          />
          <ValueCard
            title="Simplicity"
            description="Intuitive interface with essential features only. No overwhelming complexity."
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-[#2F7BFF] to-[#4A90FF] rounded-3xl p-16 text-center text-white shadow-2xl">
          <h2 className="text-4xl font-bold mb-6">Ready to Connect Simply?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join ConnectSimple today and experience social media the way it
            should be - focused on real connections, not algorithms.
          </p>
          <a
            href="/account/signup"
            className="inline-block px-10 py-4 bg-white text-[#2F7BFF] font-semibold rounded-xl hover:bg-gray-50 transition-all shadow-xl text-lg"
          >
            Get Started Free
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-12 text-center text-[#8FA1D4]">
        <p>© 2024 ConnectSimple. A minimalist social media platform.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#EBEEFF] hover:shadow-xl transition-all">
      <div className="w-16 h-16 bg-[#EEF2FF] rounded-xl flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-[#263255] mb-3">{title}</h3>
      <p className="text-[#8FA1D4] leading-relaxed">{description}</p>
    </div>
  );
}

function ValueCard({ title, description }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#EBEEFF]">
      <h3 className="text-2xl font-bold text-[#263255] mb-3">{title}</h3>
      <p className="text-[#8FA1D4] leading-relaxed">{description}</p>
    </div>
  );
}
