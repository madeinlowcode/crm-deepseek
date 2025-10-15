import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-blue-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            CRM
            <span className="text-blue-600 dark:text-blue-400"> Inteligente</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Transforme leads em clientes com automação inteligente e gestão visual do seu funil de vendas
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Qualificação Automática
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Agente SDR com IA para qualificar leads automaticamente
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Gestão Visual
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Kanban visual para acompanhar todo o funil de vendas
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Agendamento Inteligente
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Integração com Google Calendar e redução de no-shows
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/login"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors"
            >
              Acessar Sistema
            </Link>

            <Link
              href="/dashboard"
              className="border border-blue-600 text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:border-blue-400 dark:hover:bg-blue-900/20 font-medium py-3 px-8 rounded-lg transition-colors"
            >
              Ver Dashboard
            </Link>
          </div>

          <div className="mt-16 text-sm text-gray-500 dark:text-gray-400">
            <p>Desenvolvido com Next.js 15.5.5, React 19.1.0 e TypeScript 5</p>
          </div>
        </div>
      </div>
    </div>
  );
}
