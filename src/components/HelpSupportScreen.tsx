import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, MessageCircle, Phone, Mail, HelpCircle, ChevronDown, Search } from 'lucide-react';
import { NavigationContextType } from '../App';

interface HelpSupportScreenProps {
  navigation: NavigationContextType;
}

const faqs = [
  {
    id: 1,
    question: 'How long does delivery take?',
    answer: 'We deliver your groceries in just 10 minutes! Our express delivery service ensures you get your items fresh and fast.',
  },
  {
    id: 2,
    question: 'What are the delivery charges?',
    answer: 'Delivery is FREE on orders above ₹199. For orders below ₹199, a nominal delivery fee of ₹29 applies.',
  },
  {
    id: 3,
    question: 'Can I cancel my order?',
    answer: 'Yes, you can cancel your order before it\'s out for delivery. No cancellation charges apply for orders cancelled within 2 minutes of placing.',
  },
  {
    id: 4,
    question: 'What payment methods do you accept?',
    answer: 'We accept UPI, Credit/Debit Cards, Net Banking, and Cash on Delivery. All online payments are 100% secure.',
  },
  {
    id: 5,
    question: 'How do I track my order?',
    answer: 'You can track your order in real-time from the Orders section. You\'ll also receive SMS and push notifications about your order status.',
  },
  {
    id: 6,
    question: 'What if I receive a damaged product?',
    answer: 'If you receive a damaged or incorrect product, please contact us immediately. We\'ll arrange for a replacement or refund within 24 hours.',
  },
];

const contactMethods = [
  {
    id: 1,
    icon: Phone,
    title: 'Call Us',
    subtitle: '1800-XXX-XXXX',
    description: 'Available 24/7',
    color: 'from-[#10B981] to-[#059669]',
  },
  {
    id: 2,
    icon: MessageCircle,
    title: 'Live Chat',
    subtitle: 'Chat with us',
    description: 'Average response time: 2 mins',
    color: 'from-[#14B8A6] to-[#0D9488]',
  },
  {
    id: 3,
    icon: Mail,
    title: 'Email Us',
    subtitle: 'support@freshcart.com',
    description: 'We\'ll respond within 24 hours',
    color: 'from-[#8B5CF6] to-[#7C3AED]',
  },
];

export function HelpSupportScreen({ navigation }: HelpSupportScreenProps) {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen flex flex-col bg-[var(--color-background)]">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigation.goBack()}
            className="w-10 h-10 rounded-full bg-[var(--color-background)] flex items-center justify-center hover:bg-[var(--color-border)] transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-[var(--color-text)]" />
          </button>
          <h2 className="text-[var(--color-text)]">Help & Support</h2>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[var(--color-text-light)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for help..."
            className="w-full h-12 pl-12 pr-4 bg-[var(--color-background)] border-2 border-[var(--color-border)] rounded-[12px] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {/* Contact Methods */}
        <div className="mb-6">
          <h4 className="text-[var(--color-text)] mb-4">Contact Us</h4>
          <div className="grid gap-3">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <motion.button
                  key={method.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-4 bg-white rounded-[16px] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-[14px] bg-gradient-to-br ${method.color} flex items-center justify-center`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[var(--color-text)] mb-1">{method.title}</div>
                      <div className="text-[var(--color-text-light)] text-sm mb-1">
                        {method.subtitle}
                      </div>
                      <div className="text-[var(--color-text-light)] text-xs">
                        {method.description}
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* FAQs */}
        <div>
          <h4 className="text-[var(--color-text)] mb-4">Frequently Asked Questions</h4>
          <div className="space-y-2">
            {filteredFaqs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                className="bg-white rounded-[16px] overflow-hidden shadow-[var(--shadow-soft)]"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-[var(--color-background)] transition-colors"
                >
                  <div className="flex items-start gap-3 flex-1">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <HelpCircle className="w-5 h-5 text-[var(--color-primary)]" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[var(--color-text)]">{faq.question}</div>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedFaq === faq.id ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0 ml-2"
                  >
                    <ChevronDown className="w-5 h-5 text-[var(--color-text-light)]" />
                  </motion.div>
                </button>
                
                <motion.div
                  initial={false}
                  animate={{
                    height: expandedFaq === faq.id ? 'auto' : 0,
                    opacity: expandedFaq === faq.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 pl-[68px] text-[var(--color-text-light)] text-sm leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}

            {filteredFaqs.length === 0 && (
              <div className="text-center py-8 text-[var(--color-text-light)]">
                No FAQs found matching your search.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
