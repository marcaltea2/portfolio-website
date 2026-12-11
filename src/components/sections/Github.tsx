import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const GITHUB_USERNAME = "marcaltea2";

type Contribution = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type GithubResponse = {
  total: Record<string, number>;
  contributions: Contribution[];
};

async function getGithubContributions() {
  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
      {
        next: {
          revalidate: 86400,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch GitHub contributions");
    }

    return (await response.json()) as GithubResponse;
  } catch (error) {
    console.error("GitHub contributions error:", error);
    return null;
  }
}

export default async function Github() {
  const data = await getGithubContributions();

  const contributions = data?.contributions ?? [];

  const totalContributions = data?.total.lastYear;

  // Align the first contribution with its weekday.
  const firstDate = contributions[0]?.date;

  const startingDay = firstDate
    ? new Date(`${firstDate}T00:00:00Z`).getUTCDay()
    : 0;

  const paddedContributions: (Contribution | null)[] = [
    ...Array<null>(startingDay).fill(null),
    ...contributions,
  ];

  return (
    <section
      id="github"
      className="w-full py-12 lg:py-16"
    >
      {/* Section Header */}
      <div className="mb-10 flex items-center justify-between gap-4">
        <h2 className="font-mono text-sm text-muted">
          Github
        </h2>

        <Link
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex items-center gap-2
            font-mono text-xs uppercase
            tracking-wider text-muted
            transition-colors hover:text-heading
          "
        >
          @{GITHUB_USERNAME}

          <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* Contribution Graph */}
      {data ? (
        <>
          <div className="w-full overflow-hidden">
            <div
              className="
                grid w-max
                grid-flow-col grid-rows-7
                gap-1.75
              "
            >
              {paddedContributions.map((contribution, index) => {
                if (!contribution) {
                  return (
                    <span
                      key={`empty-${index}`}
                      className="h-2 w-2"
                    />
                  );
                }

                const styles = [
                  "h-[3px] w-[3px] bg-neutral-300 dark:bg-neutral-700",
                  "h-[4px] w-[4px] bg-neutral-400 dark:bg-neutral-600",
                  "h-[5px] w-[5px] bg-neutral-600 dark:bg-neutral-400",
                  "h-[7px] w-[7px] bg-neutral-800 dark:bg-neutral-200",
                  "h-[8px] w-[8px] bg-black dark:bg-white",
                ];

                return (
                  <span
                    key={contribution.date}
                    title={`${contribution.date}: ${contribution.count} contributions`}
                    aria-label={`${contribution.date}: ${contribution.count} contributions`}
                    className="
                      flex h-2 w-2
                      items-center justify-center
                    "
                  >
                    <span
                      className={`
                        rounded-full
                        ${styles[contribution.level]}
                      `}
                    />
                  </span>
                );
              })}
            </div>
          </div>

          {/* Contribution Count */}
          <p
            className="
              mt-8 font-mono text-xs
              uppercase tracking-wider text-muted
            "
          >
            {typeof totalContributions === "number"
              ? `${totalContributions.toLocaleString()} contributions in the last year`
              : "GitHub activity in the last year"}
          </p>
        </>
      ) : (
        <p className="font-mono text-xs text-muted">
          GitHub contribution data is temporarily unavailable.
        </p>
      )}
    </section>
  );
}