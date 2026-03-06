---
title: "How It Works - Skylantix"
description: "Understanding how Skylantix operates with community values, transparent operation, and personal infrastructure."
layout: "company"
---

{{< section-container class="bg-gradient-to-b from-blue-50 via-purple-50 to-white pt-20 pb-32" >}}
    <div class="text-center max-w-4xl mx-auto">
        <h1 class="text-4xl md:text-5xl font-bold mb-6">How Skylantix Works</h1>
        <p class="text-xl text-gray-700 mb-8">
            Privacy-first cloud hosting with transparent operation and personal service.
        </p>
    </div>
{{< /section-container >}}

{{< section-container class="py-20 bg-white" >}}
    <div class="max-w-4xl mx-auto">
        <h2 class="text-3xl font-bold mb-8">The Service Model</h2>
        <div class="prose prose-lg text-gray-700 mb-8">
            <p>
                Skylantix operates as a <strong>privacy-first cloud hosting service</strong> with transparent operations and personal support. The active services are Nextcloud Personal at $12/month or $120/year and Immich Photo Backup at $7/month or $70/year. Dedicated Nextcloud tiers and Bitwarden are coming next.
            </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border-2 border-blue-200">
                <div class="text-3xl font-bold text-blue-600 mb-2">Transparent</div>
                <h3 class="font-bold text-blue-900 mb-2">Clear Operations</h3>
                <p class="text-sm text-gray-700">Clear communication, honest updates, and infrastructure choices you can understand.</p>
            </div>
            <div class="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border-2 border-purple-200">
                <div class="text-3xl font-bold text-purple-600 mb-2">$12</div>
                <h3 class="font-bold text-purple-900 mb-2">Simple Pricing</h3>
                <p class="text-sm text-gray-700">Nextcloud Personal starts at $12/month. Immich Photo Backup starts at $7/month. Both active services can be expanded with storage add-ons.</p>
            </div>
            <div class="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg border-2 border-green-200">
                <div class="text-3xl font-bold text-green-600 mb-2">Personal</div>
                <h3 class="font-bold text-green-900 mb-2">Talk to a Real Person</h3>
                <p class="text-sm text-gray-700">Direct access to the person running your infrastructure. Support via email, not ticket systems.</p>
            </div>
        </div>
    </div>
{{< /section-container >}}

{{< section-container class="py-20 bg-gray-50" >}}
    <div class="max-w-5xl mx-auto">
        <h2 class="text-3xl font-bold mb-8 text-center">Customer Journey</h2>
        <div class="space-y-6">
            <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                <div class="flex items-start">
                    <div class="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 font-bold">1</div>
                    <div>
                        <h3 class="text-xl font-bold text-gray-900 mb-2">Choose Your Service</h3>
                        <p class="text-gray-700">Select Nextcloud Personal or Immich Photo Backup, choose monthly or annual billing, and add storage if needed.</p>
                    </div>
                </div>
            </div>
            <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
                <div class="flex items-start">
                    <div class="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 font-bold">2</div>
                    <div>
                        <h3 class="text-xl font-bold text-gray-900 mb-2">Checkout & Verification</h3>
                        <p class="text-gray-700">Create your account, verify your email, and complete checkout through Stripe with your selected billing cadence.</p>
                    </div>
                </div>
            </div>
            <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
                <div class="flex items-start">
                    <div class="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 font-bold">3</div>
                    <div>
                        <h3 class="text-xl font-bold text-gray-900 mb-2">Provisioning</h3>
                        <p class="text-gray-700">You receive the onboarding and access details needed to start using your service.</p>
                    </div>
                </div>
            </div>
            <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-amber-500">
                <div class="flex items-start">
                    <div class="bg-amber-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 font-bold">4</div>
                    <div>
                        <h3 class="text-xl font-bold text-gray-900 mb-2">Ongoing Support</h3>
                        <p class="text-gray-700">Get direct email support from Skylantix. Billing continues through your chosen plan, and cancellation takes effect at the end of the current billing period.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
{{< /section-container >}}

{{< section-container class="py-20 bg-white" >}}
    <div class="max-w-5xl mx-auto">
        <h2 class="text-3xl font-bold mb-8 text-center">Infrastructure Architecture</h2>
        <div class="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-8 border-2 border-blue-200">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">Phased Infrastructure Rollout</h3>
            <p class="text-gray-700 mb-6">
                <strong>Phase 1 (Launch):</strong> Single node in Orange County, CA with RAID Z3<br>
                <strong>Phase 2 (100 members):</strong> Add second geographically distinct node for redundancy<br>
                <strong>Phase 3 (As needed):</strong> Add additional nodes for full geographic distribution<br>
                Each location will host users with optimal load balancing and redundancy.
            </p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div class="bg-white p-6 rounded-lg shadow-sm">
                    <h4 class="font-bold text-blue-900 mb-3">🌐 Cloudflare Edge Network</h4>
                    <p class="text-sm text-gray-700">All services fronted by Cloudflare for DDoS protection, SSL, and caching. Reduces bandwidth by 96-98%.</p>
                </div>
                <div class="bg-white p-6 rounded-lg shadow-sm">
                    <h4 class="font-bold text-purple-900 mb-3">💾 Owner-Managed Hardware</h4>
                    <p class="text-sm text-gray-700">We own all hardware outright. No AWS lock-in. RAID Z3 redundancy. LUKS encrypted drives.</p>
                </div>
                <div class="bg-white p-6 rounded-lg shadow-sm">
                    <h4 class="font-bold text-green-900 mb-3">⚡ Redundant Power & Internet</h4>
                    <p class="text-sm text-gray-700">Redundant power and internet systems. Built for reliability.</p>
                </div>
                <div class="bg-white p-6 rounded-lg shadow-sm">
                    <h4 class="font-bold text-amber-900 mb-3">🔐 Privacy-First Design</h4>
                    <p class="text-sm text-gray-700">Data stays in California. End-to-end encryption for Nextcloud. No data mining or selling information.</p>
                </div>
            </div>
        </div>
    </div>
{{< /section-container >}}

{{< section-container class="py-20 bg-gradient-to-br from-purple-50 to-pink-50" >}}
    <div class="max-w-4xl mx-auto">
        <h2 class="text-3xl font-bold mb-8 text-center">Feedback & Transparency</h2>
        <div class="bg-white rounded-xl shadow-lg p-8">
            <p class="text-lg text-gray-700 mb-6">
                Your input helps shape Skylantix priorities and direction:
            </p>
            <div class="space-y-4">
                <div class="flex items-start p-4 bg-blue-50 rounded-lg">
                    <span class="text-2xl mr-4">🤝</span>
                    <div>
                        <h4 class="font-bold text-blue-900 mb-1">Open-Source Support</h4>
                        <p class="text-sm text-gray-700">Supporting open-source and privacy-aligned projects is a core goal once sustainably profitable. Your input helps shape which projects we support.</p>
                    </div>
                </div>
                <div class="flex items-start p-4 bg-purple-50 rounded-lg">
                    <span class="text-2xl mr-4">🚀</span>
                    <div>
                        <h4 class="font-bold text-purple-900 mb-1">Feature Priorities</h4>
                        <p class="text-sm text-gray-700">Your feedback shapes which new services and features get developed (containerized hosting, additional apps, etc.).</p>
                    </div>
                </div>
                <div class="flex items-start p-4 bg-green-50 rounded-lg">
                    <span class="text-2xl mr-4">💬</span>
                    <div>
                        <h4 class="font-bold text-green-900 mb-1">Email Discussions</h4>
                        <p class="text-sm text-gray-700">Email discussions on policies, infrastructure changes, and service evolution. Your input matters.</p>
                    </div>
                </div>
                <div class="flex items-start p-4 bg-amber-50 rounded-lg">
                    <span class="text-2xl mr-4">📊</span>
                    <div>
                        <h4 class="font-bold text-amber-900 mb-1">Operational Transparency</h4>
                        <p class="text-sm text-gray-700">I'll share meaningful operational transparency—showing how systems perform and what I'm improving.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
{{< /section-container >}}

{{< section-container class="py-20 bg-white" >}}
    <div class="max-w-4xl mx-auto">
        <h2 class="text-3xl font-bold mb-8">Sustainability Model</h2>
        <div class="prose prose-lg text-gray-700">
            <p>
                Skylantix is designed for <strong>long-term sustainability</strong>:
            </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div class="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-500">
                <h4 class="font-bold text-gray-900 mb-3">Fixed Costs, Stable Revenue</h4>
                <p class="text-sm text-gray-700">Hardware amortized over 3-5 years. Predictable revenue from $12/month members enables sustainable operations without investor pressure.</p>
            </div>
            <div class="bg-gray-50 p-6 rounded-lg border-l-4 border-purple-500">
                <h4 class="font-bold text-gray-900 mb-3">Sustainable Wages</h4>
                <p class="text-sm text-gray-700">After operational costs, livable wages ensure the service can continue long-term without burning out.</p>
            </div>
            <div class="bg-gray-50 p-6 rounded-lg border-l-4 border-green-500">
                <h4 class="font-bold text-gray-900 mb-3">Service Reinvestment</h4>
                <p class="text-sm text-gray-700">Surplus supports infrastructure improvements, new features, and keeping prices stable long-term.</p>
            </div>
            <div class="bg-gray-50 p-6 rounded-lg border-l-4 border-amber-500">
                <h4 class="font-bold text-gray-900 mb-3">Ecosystem Support</h4>
                <p class="text-sm text-gray-700">Supporting open-source and privacy-aligned projects is a core goal once sustainably profitable.</p>
            </div>
        </div>
    </div>
{{< /section-container >}}

{{< section-container class="py-20 bg-gray-50" >}}
    <div class="max-w-4xl mx-auto">
        <h2 class="text-3xl font-bold mb-8 text-center">What Makes This Different</h2>
        <div class="space-y-4">
            <div class="bg-white rounded-lg shadow-sm p-6 border-l-4 border-blue-500">
                <h4 class="font-bold text-gray-900 mb-2">Not Venture-Backed</h4>
                <p class="text-gray-700">No investors demanding compromises. The focus stays on service quality.</p>
            </div>
            <div class="bg-white rounded-lg shadow-sm p-6 border-l-4 border-purple-500">
                <h4 class="font-bold text-gray-900 mb-2">Personal Service</h4>
                <p class="text-gray-700">You'll always talk to a real person. This isn't AWS—it's built for people.</p>
            </div>
            <div class="bg-white rounded-lg shadow-sm p-6 border-l-4 border-green-500">
                <h4 class="font-bold text-gray-900 mb-2">Transparent Operation</h4>
                <p class="text-gray-700">Operational transparency. Member feedback welcomed. Direct communication. I operate openly because trust requires it.</p>
            </div>
            <div class="bg-white rounded-lg shadow-sm p-6 border-l-4 border-amber-500">
                <h4 class="font-bold text-gray-900 mb-2">Privacy-First Infrastructure</h4>
                <p class="text-gray-700">California-based hardware I own. No hyperscaler lock-in. No surveillance capitalism. Your data stays yours.</p>
            </div>
        </div>
    </div>
{{< /section-container >}}

{{< section-container class="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white" >}}
    <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to Choose Your Tier?</h2>
        <p class="text-xl leading-relaxed mb-8">
            Privacy-first Nextcloud hosting. Always talk to a real person. California-based infrastructure. Three tiers, one honest price.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://dash.skylantix.com/onboarding" class="inline-flex items-center justify-center px-8 py-4 rounded-lg font-bold transition duration-200 ease-in-out bg-white text-blue-900 hover:bg-gray-100 hover:scale-105 text-lg">
                Choose Your Tier
            </a>
            <a href="/future" class="inline-flex items-center justify-center px-8 py-4 rounded-lg font-bold transition duration-200 ease-in-out bg-purple-700 text-white hover:bg-purple-600 hover:scale-105 text-lg border-2 border-white">
                See What's Coming
            </a>
            <a href="/philosophy" class="inline-flex items-center justify-center px-8 py-4 rounded-lg font-bold transition duration-200 ease-in-out bg-blue-700 text-white hover:bg-blue-600 hover:scale-105 text-lg border-2 border-white">
                Read Our Philosophy
            </a>
        </div>
    </div>
{{< /section-container >}}

{{< cta >}}
