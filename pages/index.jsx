import React from 'react';

function LandingPage() {
  return (
    <div dangerouslySetInnerHTML={{ __html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Startup Leadership Talent Network - Accelerating Your Startup's Growth with High-Caliber Executive Talent</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body class="bg-white">
    <!-- Navigation -->
    <nav class="bg-white shadow-lg">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-20">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <h1 class="text-2xl font-bold text-gray-900">Startup Leadership Talent Network</h1>
                    </div>
                </div>
                <div class="flex items-center space-x-8">
                    <a href="#about" class="text-gray-700 hover:text-gray-900 font-medium">About</a>
                    <a href="#services" class="text-gray-700 hover:text-gray-900 font-medium">Services</a>
                    <a href="#contact" class="text-gray-700 hover:text-gray-900 font-medium">Contact</a>
                    <button class="bg-gray-900 text-white px-6 py-3 rounded-md hover:bg-gray-800 font-medium">
                        Join Now for Exclusive Access
                    </button>
                </div>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div class="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Unlock Growth with Our Exclusive Network of Pre-Vetted Executive Talent
                    </h1>
                    <p class="text-xl text-gray-600 mb-8">
                        Exclusively for fast-growing startups, our invite-only network provides access to a curated pool of seasoned leaders ready to drive your startup's success in key functions like sales, marketing, and customer success.
                    </p>
                    <div class="flex flex-col sm:flex-row gap-4">
                        <button class="bg-gray-900 text-white px-8 py-4 rounded-md text-lg font-medium hover:bg-gray-800">
                            Join Now for Exclusive Access
                        </button>
                        <button class="border border-gray-300 text-gray-700 px-8 py-4 rounded-md text-lg font-medium hover:bg-gray-50">
                            Learn More
                        </button>
                    </div>
                </div>
                <div class="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
                    <i class="fas fa-chart-line text-6xl text-gray-400"></i>
                </div>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section id="services" class="py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-3xl font-bold text-gray-900 mb-4">Our Services</h2>
                <p class="text-lg text-gray-600">Professional solutions for your business needs</p>
            </div>
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                <div class="p-8 bg-white rounded-lg shadow-md border hover:shadow-lg transition duration-300">
                    <div class="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                        <i class="fas fa-briefcase text-2xl text-gray-600"></i>
                    </div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-3">Curated pool of pre-screened executive candidates</h3>
                    <p class="text-gray-600">Our curated pool of pre-screened executive candidates eliminates the risk of hiring unqualified leaders, saving you time and effort.</p>
                </div>
                
                <div class="p-8 bg-white rounded-lg shadow-md border hover:shadow-lg transition duration-300">
                    <div class="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                        <i class="fas fa-briefcase text-2xl text-gray-600"></i>
                    </div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-3">Personalized matching and recommendation service</h3>
                    <p class="text-gray-600">Our personalized matching and recommendation service ensures your startup gets the right talent who aligns with your vision and values.</p>
                </div>
                
                <div class="p-8 bg-white rounded-lg shadow-md border hover:shadow-lg transition duration-300">
                    <div class="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                        <i class="fas fa-briefcase text-2xl text-gray-600"></i>
                    </div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-3">Onboarding and integration support</h3>
                    <p class="text-gray-600">Our onboarding and integration support make certain your new leaders adapt quickly and smoothly to your startup's culture and workflows, ensuring a seamless transition.</p>
                </div>
                
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="bg-gray-50 py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-2 gap-12 items-center">
                <div class="bg-gray-200 h-80 rounded-lg flex items-center justify-center">
                    <i class="fas fa-users text-6xl text-gray-400"></i>
                </div>
                <div>
                    <h2 class="text-3xl font-bold text-gray-900 mb-6">Why Choose Us?</h2>
                    <div class="space-y-6">
                        
                        <div class="flex items-start">
                            <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                                <i class="fas fa-check text-green-600 text-sm"></i>
                            </div>
                            <p class="text-gray-700 text-lg">A founder of a $10M ARR B2B software startup joins the Startup Leadership Talent Network to find a new VP of Sales. The network matches them with a pre-vetted candidate who has experience scaling similar B2B companies, and the onboarding process helps the new leader integrate quickly and effectively.</p>
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonial -->
    <section class="py-20">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <blockquote class="text-2xl text-gray-700 mb-8">
                "As a founder, I understand the struggle of finding the right senior leaders to join your team. The limited talent pool and the time-consuming hiring process can hinder your startup's growth. That's why I created the Startup Leadership Talent Network. I want to make it easier for you to find and onboard high-caliber executive talents who can drive your startup's growth. Join us today and let's grow together."
            </blockquote>
            <p class="text-gray-600 text-lg">CEO & Founder</p>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-gray-900 text-white py-20">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 class="text-3xl font-bold mb-4">Ready to Transform Your Business?</h2>
            <p class="text-xl mb-8 text-gray-300">Get started with a free consultation today</p>
            <button class="bg-white text-gray-900 px-8 py-4 rounded-md text-lg font-medium hover:bg-gray-100">
                Join Now for Exclusive Access
            </button>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>&copy; 2024 Startup Leadership Talent Network. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>` }} />
  );
}

export default LandingPage;