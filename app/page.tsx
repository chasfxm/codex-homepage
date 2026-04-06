export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold tracking-wide">ADEN Ventures</h1>
            <p className="text-xs text-white/60">사업자 자금·투자 연결 플랫폼</p>
          </div>

          <nav className="hidden gap-6 text-sm text-white/80 md:flex">
            <a href="#home" className="hover:text-white">메인</a>
            <a href="#about" className="hover:text-white">사업소개</a>
            <a href="#participation" className="hover:text-white">사업참여</a>
            <a href="#finance" className="hover:text-white">금융지원</a>
            <a href="#policy" className="hover:text-white">정책자금 컨설팅</a>
            <a href="#fund" className="hover:text-white">투자조합</a>
            <a href="#cases" className="hover:text-white">성공사례</a>
            <a href="#contact" className="hover:text-white">고객센터</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-neutral-950 via-black to-neutral-900"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            ADEN Ventures
          </p>
          <h2 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            사업의 가능성을
            <br />
            자금과 연결합니다
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-7 text-white/70 md:text-lg">
            투자자, 사업자, 금융지원, 정책자금, 투자조합을 연결하는
            실전형 비즈니스 플랫폼
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#participation"
              className="rounded-2xl bg-cyan-500 px-6 py-3 text-center font-semibold text-black transition hover:bg-cyan-400"
            >
              사업 참여하기
            </a>
            <a
              href="#contact"
              className="rounded-2xl border border-white/20 px-6 py-3 text-center font-semibold text-white transition hover:bg-white/10"
            >
              투자 문의하기
            </a>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-white/50">핵심 가치</p>
              <h3 className="mt-2 text-xl font-semibold">자금 연결</h3>
              <p className="mt-3 text-sm leading-6 text-white/70">
                사업자와 투자자를 연결하여 실질적인 자금 흐름 구조를 설계합니다.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-white/50">핵심 가치</p>
              <h3 className="mt-2 text-xl font-semibold">금융지원 연계</h3>
              <p className="mt-3 text-sm leading-6 text-white/70">
                금융지원과 정책자금 활용 방안을 검토하여 가능한 방향을 제시합니다.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-white/50">핵심 가치</p>
              <h3 className="mt-2 text-xl font-semibold">사업 확장성</h3>
              <p className="mt-3 text-sm leading-6 text-white/70">
                투자조합, 참여 구조, 성공사례 기반으로 확장 가능한 모델을 구축합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-b border-white/10 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              사업소개
            </p>
            <h3 className="mt-3 text-3xl font-bold md:text-4xl">
              ADEN Ventures는 무엇을 하는가
            </h3>
            <p className="mt-6 text-base leading-8 text-white/70">
              ADEN Ventures는 사업자와 투자자를 연결하고, 금융지원 및 정책자금 활용 방안을
              함께 검토하는 실전형 플랫폼입니다. 단순한 소개가 아니라 사업성 검토,
              참여 구조 설계, 자금조달 방향 제시, 투자조합 연계까지 포함한 종합 구조를
              지향합니다.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 p-6">
              <h4 className="text-lg font-semibold">사업자 연결</h4>
              <p className="mt-3 text-sm leading-6 text-white/70">
                자금이 필요하거나 사업 확장이 필요한 사업자에게 현실적인 참여 구조를 제안합니다.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 p-6">
              <h4 className="text-lg font-semibold">투자자 연결</h4>
              <p className="mt-3 text-sm leading-6 text-white/70">
                투자 기회를 찾는 참여자에게 사업 정보와 참여 가능성을 연결합니다.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 p-6">
              <h4 className="text-lg font-semibold">컨설팅 구조</h4>
              <p className="mt-3 text-sm leading-6 text-white/70">
                금융지원, 정책자금, 투자조합 등 복합적인 구조를 사업 방향에 맞게 설계합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Participation */}
      <section id="participation" className="border-b border-white/10 bg-black">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            사업참여
          </p>
          <h3 className="mt-3 text-3xl font-bold md:text-4xl">
            투자자와 사업자를 위한 참여 구조
          </h3>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-cyan-500/30 bg-cyan-500/10 p-8">
              <p className="text-sm text-cyan-300">투자자</p>
              <h4 className="mt-2 text-2xl font-bold">투자자 참여</h4>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-white/80">
                <li>• 사업성 있는 프로젝트 검토</li>
                <li>• 투자 참여 가능 구조 상담</li>
                <li>• 조합 또는 개별 참여 방식 검토</li>
                <li>• 리스크와 참여 방향 사전 안내</li>
              </ul>
              <a
                href="#contact"
                className="mt-8 inline-block rounded-2xl bg-cyan-400 px-5 py-3 font-semibold text-black hover:bg-cyan-300"
              >
                투자자 문의
              </a>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <p className="text-sm text-white/60">사업자</p>
              <h4 className="mt-2 text-2xl font-bold">사업자 참여</h4>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-white/80">
                <li>• 사업 확장 및 자금 연결 상담</li>
                <li>• 투자자 연결 구조 검토</li>
                <li>• 금융지원 및 정책자금 방향 검토</li>
                <li>• 사업계획 정리 및 참여 기반 설계</li>
              </ul>
              <a
                href="#contact"
                className="mt-8 inline-block rounded-2xl border border-white/20 px-5 py-3 font-semibold text-white hover:bg-white/10"
              >
                사업자 문의
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Finance */}
      <section id="finance" className="border-b border-white/10 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            금융지원
          </p>
          <h3 className="mt-3 text-3xl font-bold md:text-4xl">
            금융지원을 통한 자금 조달 방향 검토
          </h3>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/70">
            사업자의 현재 상황, 사업성, 자금 필요 목적을 검토하여 적합한 금융지원 방향을
            함께 살펴봅니다. 단순 대출 개념이 아니라 구조적 접근을 통해 가능성을 검토합니다.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 p-6">
              <h4 className="text-lg font-semibold">운영자금 검토</h4>
              <p className="mt-3 text-sm leading-6 text-white/70">
                사업 운영에 필요한 자금 흐름과 현실 가능한 방향을 분석합니다.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 p-6">
              <h4 className="text-lg font-semibold">시설 및 설비 자금</h4>
              <p className="mt-3 text-sm leading-6 text-white/70">
                장비, 설비, 공간 구축과 관련한 자금 활용 구조를 검토합니다.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 p-6">
              <h4 className="text-lg font-semibold">성장 단계별 자금</h4>
              <p className="mt-3 text-sm leading-6 text-white/70">
                초기, 확장기, 전환기 등 사업 단계에 따라 필요한 방향을 제안합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Policy */}
      <section id="policy" className="border-b border-white/10 bg-black">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            정책자금 컨설팅
          </p>
          <h3 className="mt-3 text-3xl font-bold md:text-4xl">
            정책자금 활용 가능성 검토 및 컨설팅
          </h3>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/70">
            업종, 사업 이력, 매출 구조, 성장 계획 등을 바탕으로 정책자금 활용 가능성을
            검토하고 준비 방향을 안내합니다.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h4 className="text-lg font-semibold">사전 진단</h4>
              <p className="mt-3 text-sm leading-6 text-white/70">
                현재 사업 상태를 기준으로 가능한 정책자금 방향을 정리합니다.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h4 className="text-lg font-semibold">준비 방향 안내</h4>
              <p className="mt-3 text-sm leading-6 text-white/70">
                사업계획, 자금 사용 목적, 준비서류 방향을 실무적으로 안내합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fund */}
      <section id="fund" className="border-b border-white/10 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            투자조합
          </p>
          <h3 className="mt-3 text-3xl font-bold md:text-4xl">
            투자조합 기반의 참여 구조 검토
          </h3>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/70">
            프로젝트 성격과 참여 구조에 따라 투자조합 방식의 가능성을 검토하고,
            참여자와 사업자의 연결 구조를 설계합니다.
          </p>

          <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <h4 className="text-lg font-semibold">참여 구조 설계</h4>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  사업 모델에 맞는 참여 구조와 연결 방식을 검토합니다.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold">투자자 연계</h4>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  참여 의사가 있는 투자자와 프로젝트를 연결합니다.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold">운영 방향 검토</h4>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  사업 진행 흐름과 확장성을 고려한 방향을 함께 살펴봅니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cases */}
      <section id="cases" className="border-b border-white/10 bg-black">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            성공사례
          </p>
          <h3 className="mt-3 text-3xl font-bold md:text-4xl">
            실제 진행 사례와 구조 예시
          </h3>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 p-6">
              <p className="text-sm text-white/50">Case 01</p>
              <h4 className="mt-2 text-lg font-semibold">사업 확장 자금 구조 검토</h4>
              <p className="mt-3 text-sm leading-6 text-white/70">
                확장 단계의 사업자에게 자금 방향과 참여 구조를 정리한 사례
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 p-6">
              <p className="text-sm text-white/50">Case 02</p>
              <h4 className="mt-2 text-lg font-semibold">정책자금 준비 방향 제시</h4>
              <p className="mt-3 text-sm leading-6 text-white/70">
                업종 특성과 사업 계획에 맞춰 준비 방향을 정리한 사례
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 p-6">
              <p className="text-sm text-white/50">Case 03</p>
              <h4 className="mt-2 text-lg font-semibold">투자자 연결 구조 상담</h4>
              <p className="mt-3 text-sm leading-6 text-white/70">
                투자자와 사업자의 연결 가능성을 사전 검토한 사례
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-neutral-950">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            고객센터
          </p>
          <h3 className="mt-3 text-3xl font-bold md:text-4xl">
            문의 및 상담 안내
          </h3>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/70">
            사업참여, 투자문의, 금융지원, 정책자금 컨설팅 관련 상담이 가능합니다.
            아래 연락처를 통해 문의해 주세요.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-white/50">대표문의</p>
              <p className="mt-2 text-xl font-semibold">010-3314-0447</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-white/50">이메일</p>
              <p className="mt-2 text-xl font-semibold">liberalkim@gmail.com</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-white/50">상담분야</p>
              <p className="mt-2 text-base font-semibold">
                투자 · 사업참여 · 금융지원 · 정책자금 컨설팅
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black">
        <div className="mx-auto max-w-7xl px-6 py-8 text-sm text-white/50">
          <p>© 2026 ADEN Ventures. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}