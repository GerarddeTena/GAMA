import Phaser from "phaser";
import { useEffect } from "react";
import { Menu } from "../scenes/Menu.jsx";
import { Select_Character } from "../scenes/Character_Selection.jsx";
import PauseMenu from "../scenes/PauseMenu.jsx";
import {Level2} from "../scenes/Level2.jsx";
import {Level1} from "../scenes/Level1.jsx";
import {Level3} from "../scenes/Level3.jsx";
import {Finish} from "../scenes/Finish.jsx";

const PhaserConfig = () => {
  useEffect(() => {
    const config = {
      type: Phaser.AUTO,
      width: window.innerWidth,
      height: window.innerHeight,
      physics: {
        default: "arcade",
        arcade: {
          gravity: { y: 900 },
          debug: false,
        },
      },
      scene: [Menu, Select_Character, Level1, Level2, Level3, PauseMenu, Finish],
    };

    const game = new Phaser.Game(config);

    return () => game.destroy(true);
  }, []);
};

export default PhaserConfig;
