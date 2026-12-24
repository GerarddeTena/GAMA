import Phaser from "phaser";
import { useEffect, useRef } from "react";
import { Menu } from "../scenes/Menu.js";
import { Select_Character } from "../scenes/Character_Selection.js";
import PauseMenu from "../scenes/PauseMenu.js";
import { Level1 } from "../scenes/Level1.js";
import { Level2 } from "../scenes/Level2.js";
import { Level3 } from "../scenes/Level3.js";
import { Finish } from "../scenes/Finish.js";

const PhaserConfig = (): React.JSX.Element => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      parent: containerRef.current,
      width: window.innerWidth,
      height: window.innerHeight,
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      physics: {
        default: "arcade",
        arcade: {
          gravity: { x: 0, y: 900 },
          debug: false,
        },
      },
      scene: [Menu, Select_Character, Level1, Level2, Level3, PauseMenu, Finish],
    };

    const game = new Phaser.Game(config);

    return () => {
      game.destroy(true);
    };
  }, []);

  return <div ref={containerRef} />;
};

export default PhaserConfig;