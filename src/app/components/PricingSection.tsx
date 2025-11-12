'use client';

import { CreditCard, Smartphone, Wallet, DollarSign, Check } from 'lucide-react';

export default function PricingSection() {
  const paymentMethods = [
    {
      id: 1,
      name: 'Cartão de Crédito',
      icon: CreditCard,
      description: 'Visa, Mastercard, Elo',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      id: 2,
      name: 'PIX',
      icon: Smartphone,
      description: 'Pagamento instantâneo',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      id: 3,
      name: 'Cartão de Débito',
      icon: Wallet,
      description: 'Débito à vista',
      color: 'from-purple-500 to-pink-600',
    },
    {
      id: 4,
      name: 'Boleto Bancário',
      icon: DollarSign,
      description: 'Vencimento em 3 dias',
      color: 'from-orange-500 to-red-600',
    },
  ];

  const plans = [
    {
      id: 1,
      name: 'Básico',
      price: 'R$ 49,90',
      period: '/mês',
      description: 'Ideal para começar',
      features: [
        'Até 100 usuários',
        'Relatórios básicos',
        'Suporte por email',
        '5GB de armazenamento',
        'Atualizações mensais',
      ],
      popular: false,
    },
    {
      id: 2,
      name: 'Profissional',
      price: 'R$ 99,90',
      period: '/mês',
      description: 'Mais recursos e poder',
      features: [
        'Até 500 usuários',
        'Relatórios avançados',
        'Suporte prioritário',
        '50GB de armazenamento',
        'Atualizações semanais',
        'API completa',
      ],
      popular: true,
    },
    {
      id: 3,
      name: 'Empresarial',
      price: 'R$ 249,90',
      period: '/mês',
      description: 'Solução completa',
      features: [
        'Usuários ilimitados',
        'Relatórios personalizados',
        'Suporte 24/7',
        '500GB de armazenamento',
        'Atualizações diárias',
        'API completa',
        'Gerente dedicado',
        'Treinamento incluso',
      ],
      popular: false,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Pricing Plans */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 lg:p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Planos e Preços
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Escolha o plano ideal para o seu negócio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-xl border-2 p-6 transition-all hover:shadow-xl ${
                plan.popular
                  ? 'border-cyan-500 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/20 dark:to-blue-950/20 shadow-lg'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                    Mais Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-gray-900 dark:text-gray-100">
                    {plan.price}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-lg font-semibold transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                Começar Agora
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 lg:p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Formas de Pagamento
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Escolha a forma de pagamento que preferir
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            return (
              <div
                key={method.id}
                className="group relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl transition-all cursor-pointer bg-white dark:bg-gray-800/50"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div
                    className={`w-16 h-16 rounded-full bg-gradient-to-br ${method.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-1">
                      {method.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {method.description}
                    </p>
                  </div>
                </div>

                {/* Hover effect */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-5 transition-opacity`}
                />
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            🔒 Pagamento 100% seguro e criptografado
          </p>
        </div>
      </div>
    </div>
  );
}
