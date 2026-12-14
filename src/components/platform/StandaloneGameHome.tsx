"use client";

import { checkTimesSquare, TimesSquareCompatibility } from "./TimesSquareCompatibility";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import type { PlatformGame } from "@/lib/platform-games";
import { GameInfoPanel } from "@/components/sites/gtgta/GameInfoPanel";
import styles from "@/components/sites/gtgta/ConsoleHome.module.css";

export function StandaloneGameHome({ game, onLaunch, onMedia }: {
  game: PlatformGame;
  onLaunch: () => void;
  onMedia: () => void;
}) {
  const [result, setResult] = useState<ReturnType<typeof checkTimesSquare> | null>(null);
  const options = useRef<HTMLDialogElement>(null);

  return (
    <section className={`${styles.console} ${styles.embeddedConsole}`} aria-label={game.title} data-game={game.id}>
      <div className={`${styles.stage} ${styles.singlePanelStage}`}>
        <GameInfoPanel
          title={game.title}
          status="Pre-Intalled (Ready to Play)"
          edition={game.edition}
          description={game.description}
          logo={game.cover}
          onPlay={game.id === "gta-times-square" ? () => setResult(checkTimesSquare()) : onLaunch}
          onOptions={() => options.current?.showModal()}
        />
      </div>
      {result && <TimesSquareCompatibility result={result} onClose={() => setResult(null)} onLaunch={onLaunch} />}
      <dialog ref={options} className={styles.dialog} aria-labelledby="standalone-game-options">
        <button type="button" className={`${styles.iconButton} ${styles.close}`} aria-label="Close options" onClick={() => options.current?.close()}>
          <X aria-hidden="true" />
        </button>
        <h2 id="standalone-game-options">Game options</h2>
        <div className={styles.panelStack}>
          {game.edition && <p>{game.genre} · Web Browser · Free</p>}
          <p>{game.input}</p>
          {game.media && (
            <button type="button" className={styles.secondary} onClick={() => {
              options.current?.close();
              onMedia();
            }}>View media</button>
          )}
        </div>
      </dialog>
    </section>
  );
}
