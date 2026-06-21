import { Layout } from "@/components/layout/Layout";
import { useApp } from "@/context/AppContext";
import { unlockedCount } from "@/lib/achievements";

export function AchievementsPage() {
  const { data } = useApp();
  const { achievements } = data;
  const unlocked = unlockedCount(achievements);

  return (
    <Layout title="Achievements">
      <div className="page-container space-y-4">
        <div className="card text-center">
          <p className="text-sm text-slate-500">Unlocked</p>
          <p className="font-display text-4xl font-bold">
            {unlocked}/{achievements.length}
          </p>
        </div>

        {achievements.map((a) => {
          const isUnlocked = !!a.unlockedAt;
          return (
            <article
              key={a.id}
              className={`card flex gap-4 transition ${
                isUnlocked ? "" : "opacity-50 grayscale"
              }`}
            >
              <span className="text-4xl">{a.icon}</span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{a.title}</p>
                <p className="text-sm text-slate-500">{a.description}</p>
                {isUnlocked && a.unlockedAt && (
                  <p className="mt-1 text-xs text-accent-500">
                    Unlocked {new Date(a.unlockedAt).toLocaleDateString()}
                  </p>
                )}
              </div>
              <span className="text-xl">{isUnlocked ? "✅" : "🔒"}</span>
            </article>
          );
        })}
      </div>
    </Layout>
  );
}
