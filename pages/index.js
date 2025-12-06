import React from "react";

export default function Page() {
  return (
    <main className="min-h-screen p-6 md:p-12 flex justify-center bg-gray-100">
      <div className="max-w-4xl w-full bg-white p-8 rounded-2xl shadow-lg">
        <header className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold">
            AC
          </div>
          <div>
            <h1 className="text-3xl font-extrabold">Alexandre Cardoso</h1>
            <p className="text-gray-600 text-sm">
              Desenvolvedor Front-end • Angular / React / Next.js • TypeScript
            </p>
            <p className="mt-2 text-sm text-gray-700">
              📍 Brasil • ✉️ seuemail@example.com • WhatsApp: (61) 9 8127-2441
            </p>
          </div>
        </header>

        <section className="mt-8">
          <h2 className="text-xl font-bold">Resumo</h2>
          <p className="mt-3 text-sm text-gray-700 leading-relaxed">
            Desenvolvedor Front-end com experiência em Angular (13–18),
            React/Next.js e TypeScript. Foco em performance, acessibilidade e
            boas práticas.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold">Serviços</h2>
          <ul className="list-disc list-inside mt-3 space-y-1 text-sm text-gray-700">
            <li>Landing pages e websites profissionais</li>
            <li>Sistemas com CRUD e integrações via API</li>
            <li>Testes E2E com Cypress</li>
            <li>UX refinado e performance otimizada</li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold">Stacks principais</h2>
          <ul className="grid grid-cols-2 gap-2 mt-3 text-sm text-gray-700">
            <li>Angular 13–18</li>
            <li>React / Next.js</li>
            <li>TypeScript</li>
            <li>Tailwind CSS</li>
            <li>Node.js / Prisma</li>
            <li>MongoDB / PostgreSQL</li>
            <li>Cypress / Selenium</li>
            <li>Docker / Git</li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold">Projetos</h2>
          <div className="mt-4 space-y-4">
            <div className="p-4 border rounded-xl bg-gray-50">
              <h3 className="font-semibold">Sistema de Cadastro (Angular)</h3>
              <p className="text-sm mt-1 text-gray-700">
                CRUD completo com validação de CPF, filtros e API REST.
              </p>
            </div>

            <div className="p-4 border rounded-xl bg-gray-50">
              <h3 className="font-semibold">Landing Page (Next.js)</h3>
              <p className="text-sm mt-1 text-gray-700">
                Página completa com vídeo e captura de leads.
              </p>
            </div>

            <div className="p-4 border rounded-xl bg-gray-50">
              <h3 className="font-semibold">Automação de Testes (Cypress)</h3>
              <p className="text-sm mt-1 text-gray-700">
                Testes completos para login, cadastro e fluxo de compra.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10 text-center">
          <a
            href="https://wa.me/5561981272441"
            target="_blank"
            className="px-6 py-3 bg-green-600 text-white rounded-xl shadow hover:bg-green-700 transition"
          >
            Falar no WhatsApp
          </a>
        </section>

        <footer className="mt-8 text-gray-500 text-xs text-center">
          © {new Date().getFullYear()} Alexandre Cardoso — Portfólio
        </footer>
      </div>
    </main>
  );
}
