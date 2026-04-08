import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Système de fichiers de base
const initialFS = {
  "about.txt": "Je m'appelle Gabriel Saint-Louis et je suis actuellement Apprenti Tech Lead chez Axone Conseils.",
  "exploitmedaddy": "Indice: exploitmedaddy [word]",
  "games": {
    "snake": "" ,
    "tictactoe": "",
    "2048": "",
  },
};

function getDir(fs, path) {
  let dir = fs;
  for (const p of path) {
function getDir(fs, path) {
  let dir = fs;
  for (const p of path) {
    if (Object.prototype.hasOwnProperty.call(dir, p) && typeof dir[p] === "object" && dir[p] !== null) {
      dir = dir[p];
    } else {
      return null;
    }
  }
  return dir;
}
    else return null;
  }
  return dir;
}

const errorSound = new Audio("/assets/error.mp3");

const wheelPrizes = [
  "Un Voyage Au japon",
  "Un Iphone 16",
  "Un PC Gamer",
  "Un date avec moi",
  "?",
  "100k en espèces",
];

const WHEEL_SIZE = wheelPrizes.length;

const wheelSound = new Audio("/assets/wheel.mp3");

// Liste des musiques disponibles
const musicFiles = [
  "/assets/songs/pt1.mp3",
  "/assets/songs/pt2.mp3",
  "/assets/songs/pt3.mp3",
  "/assets/songs/pt4.mp3",
  "/assets/songs/pt5.mp3",
  "/assets/songs/pt6.mp3",
];

let musicAudio = null;

const Terminal = () => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  // Ajout pour historique des commandes utilisateur
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(null);
  const [fs] = useState(initialFS);
  const [cwd, setCwd] = useState([]); // chemin courant sous forme de tableau
  const [showWheel, setShowWheel] = useState(false);
  const [prize, setPrize] = useState(null);
  const [wheelRotation, setWheelRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [spinStart, setSpinStart] = useState(null);
  const [showSnake, setShowSnake] = useState(false);
  const [showTicTacToe, setShowTicTacToe] = useState(false);
  const [show2048, setShow2048] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    inputRef.current && inputRef.current.focus();
  }, [history]);

  // Ajout : focus input dès qu'on clique/tape n'importe où dans la page
  useEffect(() => {
    const focusInput = () => {
      inputRef.current && inputRef.current.focus();
    };
    window.addEventListener("mousedown", focusInput);
    window.addEventListener("touchstart", focusInput);
    window.addEventListener("keydown", focusInput);
    return () => {
      window.removeEventListener("mousedown", focusInput);
      window.removeEventListener("touchstart", focusInput);
      window.removeEventListener("keydown", focusInput);
    };
  }, []);

  // Vérifie si un jeu est ouvert
  const isGameOpen = showSnake || showTicTacToe || show2048;

  const handleInput = (e) => {
    if (isGameOpen) return;
    setInput(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (isGameOpen) {
      e.preventDefault();
      return;
    }
    // Empêche le terminal de traiter les flèches si Snake est affiché
    if (showSnake && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
      return;
    }
    if (e.key === "Enter") {
      processCommand(input.trim());
      if (input.trim() !== "") {
        setCommandHistory([...commandHistory, input.trim()]);
      }
      setHistoryIndex(null);
      setInput("");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const found = handleAutocomplete();
      if (!found) {
        errorSound.currentTime = 0;
        errorSound.play();
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      let idx = historyIndex === null ? commandHistory.length - 1 : historyIndex - 1;
      if (idx < 0) idx = 0;
      setInput(commandHistory[idx]);
      setHistoryIndex(idx);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      if (historyIndex === null) return;
      let idx = historyIndex + 1;
      if (idx >= commandHistory.length) {
        setInput("");
        setHistoryIndex(null);
      } else {
        setInput(commandHistory[idx]);
        setHistoryIndex(idx);
      }
    }
  };

  const handleAutocomplete = () => {
    const currentDir = getDir(fs, cwd);
    const value = input.trim();
    if (!value) return false;

    const args = value.split(" ");
    // Autocomplete la commande si premier mot
    if (args.length === 1) {
      const commands = ["ls", "cd", "cat", "clear"];
      const matches = commands.filter(cmd => cmd.startsWith(args[0]));
      if (matches.length === 1) {
        setInput(matches[0] + " ");
        return true;
      }
      return false;
    }
    // Autocomplete fichier/dossier pour cd/cat
    const command = args[0];
    const partial = args[args.length - 1];
    if (["cd", "cat"].includes(command)) {
      const files = Object.keys(currentDir);
      const matches = files.filter(f => f.startsWith(partial));
      if (matches.length === 1) {
        args[args.length - 1] = matches[0];
        setInput(args.join(" ") + (command === "cd" ? "" : ""));
        return true;
      }
      return false;
    }
    return false;
  };

  const processCommand = (cmd) => {
    if (cmd === "") return;
    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    const args = cmd.split(" ").filter(Boolean);
    const command = args[0];
    const currentDir = getDir(fs, cwd);

    if (command === "help") {
      setHistory([
        ...history,
        {
          cmd,
          output: [
            "<span class='text-green-400'>Commandes disponibles :</span>",
            "<span class='text-green-300'>ls</span> : liste les fichiers et dossiers",
            "<span class='text-green-300'>cd &lt;dossier&gt;</span> : change de dossier",
            "<span class='text-green-300'>cd ..</span> : remonte d'un dossier",
            "<span class='text-green-300'>cat &lt;fichier&gt;</span> : affiche le contenu d'un fichier",
            "<span class='text-green-300'>clear</span> : efface le terminal",
            "<span class='text-green-300'>music</span> : joue une musique aléatoire",
            "<span class='text-green-300'>stop</span> : arrête la musique",
            "<span class='text-green-300'>help</span> : affiche cette aide",
            "<span class='text-green-300'>home</span> : redirige vers l'accueil",
            "<span class='text-green-300'>snake</span> : lance le jeu snake",
            "<span class='text-green-300'>tictactoe</span> : lance le jeu Morpion",
            "<span class='text-green-300'>2048</span> : lance le jeu 2048",
          ].join("<br/>"),
        },
      ]);
    } else if (command === "music") {
      // Arrêter la musique précédente si elle joue
      if (musicAudio) {
        musicAudio.pause();
        musicAudio.currentTime = 0;
      }
      // Choisir une musique au hasard
      const randomIndex = Math.floor(Math.random() * musicFiles.length);
      musicAudio = new Audio(musicFiles[randomIndex]);
      musicAudio.play();
      setHistory([...history, { cmd, output: "Lecture d'une musique aléatoire..." }]);
    } else if (command === "stop") {
      if (musicAudio) {
        musicAudio.pause();
        musicAudio.currentTime = 0;
        musicAudio = null;
        setHistory([...history, { cmd, output: "Musique arrêtée." }]);
      } else {
        setHistory([...history, { cmd, output: "Aucune musique en cours." }]);
      }
    } else if (command === "ls") {
      if (typeof currentDir !== "object") {
        setHistory([
          ...history,
          { cmd, output: "<span class='text-red-400'>Erreur: répertoire invalide.</span>" }
        ]);
        return;
      }
      const files = Object.keys(currentDir);
      const output = files.map(f =>
        typeof currentDir[f] === "object"
          ? `<span class="text-green-400">${f}</span>`
          : f
      ).join("  ");
      setHistory([...history, { cmd, output }]);
    } else if (command === "cd") {
      if (args.length < 2) {
        setHistory([...history, { cmd, output: "<span class='text-red-400'>Usage: cd &lt;dossier&gt;</span>" }]);
        return;
      }
      if (args[1] === "..") {
        if (cwd.length === 0) {
          setHistory([...history, { cmd, output: "<span class='text-red-400'>Déjà à la racine.</span>" }]);
        } else {
          setCwd(cwd.slice(0, -1));
          setHistory([...history, { cmd }]);
        }
        return;
      }
      if (typeof currentDir[args[1]] === "object") {
        setCwd([...cwd, args[1]]);
        setHistory([...history, { cmd }]);
      } else if (currentDir[args[1]]) {
        setHistory([...history, { cmd, output: `<span class='text-red-400'>'${args[1]}' n'est pas un dossier.</span>` }]);
      } else {
        setHistory([...history, { cmd, output: `<span class='text-red-400'>Aucun dossier nommé '${args[1]}'</span>` }]);
      }
    } else if (command === "cat") {
      if (args.length < 2) {
        setHistory([...history, { cmd, output: "<span class='text-red-400'>Usage: cat &lt;fichier&gt;</span>" }]);
        return;
      }
      if (args[1] === "exploitmedaddy") {
        setHistory([...history, { cmd, output: initialFS["exploitmedaddy"] }]);
      } else if (typeof currentDir[args[1]] === "string" && args[1] !== "snake") {
        setHistory([...history, { cmd, output: currentDir[args[1]] }]);
      } else if (typeof currentDir[args[1]] === "object") {
        setHistory([...history, { cmd, output: `<span class='text-red-400'>'${args[1]}' est un dossier.</span>` }]);
      } else {
        setHistory([...history, { cmd, output: `<span class='text-red-400'>Aucun fichier nommé '${args[1]}'</span>` }]);
      }
    } else if (command === "snake") {
      setShowSnake(true);
      setHistory([...history, { cmd }]);
    } else if (command === "exploitmedaddy" && args.length > 1) {
      if (args[1].length > 40) {
        setShowWheel(true);
      } else {
        setHistory([...history, { cmd, output: "T'es pas si loin..." }]);
      }
    } else if (command === "tictactoe") {
      if (cwd.length === 1 && cwd[0] === "games") {
        setShowTicTacToe(true);
        setHistory([...history, { cmd }]);
      } else {
        setHistory([...history, { cmd, output: "Commande inconnue: tictactoe (va dans le dossier games)" }]);
      }
    } else if (command === "2048") {
      if (cwd.length === 1 && cwd[0] === "games") {
        setShow2048(true);
        setHistory([...history, { cmd }]);
      } else {
        setHistory([...history, { cmd, output: "Commande inconnue: 2048 (va dans le dossier games)" }]);
      }
    } else if (command === "home") {
      navigate("/");
      setHistory([...history, { cmd, output: "Redirection vers l'accueil..." }]);
      return;
    } else {
      setHistory([...history, { cmd, output: `<span class='text-red-400'>Commande inconnue: ${command}</span>` }]);
    }
  };

  const handleSelect = (e) => {
    const val = e.target.value;
    e.target.setSelectionRange(val.length, val.length);
  };

  const handleMouseDown = (e) => {
    e.preventDefault();
    inputRef.current.focus();
    const val = inputRef.current.value;
    inputRef.current.setSelectionRange(val.length, val.length);
  };

  // Affichage du prompt avec le chemin courant
  const prompt = () => {
    const path = cwd.length === 0 ? "~" : "~/" + cwd.join("/");
    return (
      <>
        <span className="text-green-500">user@gabriel-saintlouis.com</span>
        <span>:{path}$&nbsp;</span>
      </>
    );
  };

  // Animation roue avec vitesse décroissante
  useEffect(() => {
    let animationFrame;
    let start = spinStart;
    let duration = 9000; // 11s - 2s = 9s
    let totalRot = 360 * 20; // 20 tours
    if (spinning && start === null) {
      setSpinStart(performance.now());
      // Joue le son immédiatement au début de l'animation
      wheelSound.currentTime = 0;
      wheelSound.play();
      return;
    }
    if (spinning && start !== null) {
      const animate = (now) => {
        const elapsed = now - start;
        if (elapsed >= duration) {
          setWheelRotation(0);
          setSpinning(false);
          setSpinStart(null);
          setPrize("10 BTC");
          // wheelSound.pause(); // NE PAS arrêter le son ici
          // wheelSound.currentTime = 0;
          return;
        }
        // Ease out cubic
        const t = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        const rotation = totalRot * (1 - ease);
        setWheelRotation(rotation);
        animationFrame = requestAnimationFrame(animate);
      };
      animationFrame = requestAnimationFrame(animate);
      return () => animationFrame && cancelAnimationFrame(animationFrame);
    }
    // eslint-disable-next-line
  }, [spinning, spinStart]);

  // Fonction pour "lancer" la roue
  const handleSpin = () => {
    setSpinning(true);
    setSpinStart(null);
    setPrize(null);
  };

  const displayPrizes = ["10 BTC", ...wheelPrizes.slice(1)];

  // Snake game implementation (avec bouton commencer/rejouer)
  function SnakeGame({ onClose }) {
    const canvasRef = useRef(null);
    const [started, setStarted] = useState(false);
    const [running, setRunning] = useState(false);
    const [score, setScore] = useState(0);
    const [snake, setSnake] = useState([
      { x: 8, y: 8 },
      { x: 7, y: 8 },
    ]);
    const [dir, setDir] = useState({ x: 1, y: 0 });
    const [food, setFood] = useState({ x: 12, y: 8 });
    const [gameOver, setGameOver] = useState(false);

    // Correction : direction à appliquer au prochain tick (pour éviter les bugs de direction)
    const nextDir = useRef({ x: 1, y: 0 });

    // Reset game state
    const resetGame = () => {
      setScore(0);
      setSnake([
        { x: 8, y: 8 },
        { x: 7, y: 8 },
      ]);
      setDir({ x: 1, y: 0 });
      nextDir.current = { x: 1, y: 0 };
      setFood({ x: 12, y: 8 });
      setGameOver(false);
      setRunning(false);
      setStarted(false);
    };

    // Handle keyboard (interdit les demi-tours, utilise nextDir)
    useEffect(() => {
      if (!started || !running) return;
      const handle = (e) => {
        if (!running) return;
        const { x, y } = nextDir.current;
        if (e.key === "ArrowUp" && y !== 1) {
          nextDir.current = { x: 0, y: -1 };
        } else if (e.key === "ArrowDown" && y !== -1) {
          nextDir.current = { x: 0, y: 1 };
        } else if (e.key === "ArrowLeft" && x !== 1) {
          nextDir.current = { x: -1, y: 0 };
        } else if (e.key === "ArrowRight" && x !== -1) {
          nextDir.current = { x: 1, y: 0 };
        }
      };
      window.addEventListener("keydown", handle);
      return () => window.removeEventListener("keydown", handle);
    }, [running, started]);

    // Game loop (applique la direction stockée dans nextDir à chaque tick)
    useEffect(() => {
      if (!started || !running) return;
      let frame = null;
      let lastTime = performance.now();
      let lastDir = dir;

      const step = (now) => {
        if (!running) return;
        if (now - lastTime > 120) {
          let collision = false;
          setSnake(prev => {
            const dirToUse = nextDir.current;
            if (dirToUse.x === -lastDir.x && dirToUse.y === -lastDir.y) {
              nextDir.current = lastDir;
            }
            const moveDir = nextDir.current;
            lastDir = moveDir;
            setDir(moveDir);

            const head = { x: prev[0].x + moveDir.x, y: prev[0].y + moveDir.y };
            if (
              head.x < 0 || head.x > 15 || head.y < 0 || head.y > 15
            ) {
              collision = true;
              return prev;
            }
            let ate = (head.x === food.x && head.y === food.y);
            let newSnake = [head, ...prev];
            if (!ate) newSnake.pop();
            if (newSnake.slice(1).some(seg => seg.x === head.x && seg.y === head.y)) {
              collision = true;
              return prev;
            }
            if (ate) {
              setScore(s => s + 1);
              let newFood;
              do {
                newFood = {
                  x: Math.floor(Math.random() * 16),
                  y: Math.floor(Math.random() * 16),
                };
              } while (newSnake.some(seg => seg.x === newFood.x && seg.y === newFood.y));
              setFood(newFood);
            }
            return newSnake;
          });
          if (collision) {
            setRunning(false);
            setGameOver(true);
          }
          lastTime = now;
        }
        frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
      return () => frame && cancelAnimationFrame(frame);
    }, [food, running, started, dir]);

    // Draw
    useEffect(() => {
      const ctx = canvasRef.current.getContext("2d");
      ctx.clearRect(0, 0, 320, 320);
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, 320, 320);
      // Draw food
      ctx.fillStyle = "#f59e42";
      ctx.fillRect(food.x * 20, food.y * 20, 20, 20);
      // Draw snake
      ctx.fillStyle = "#22c55e";
      snake.forEach((seg, i) => {
        ctx.fillRect(seg.x * 20, seg.y * 20, 20, 20);
      });
      // Draw score
      ctx.fillStyle = "#fff";
      ctx.font = "16px monospace";
      ctx.fillText("Score: " + score, 8, 20);
      if (gameOver) {
        ctx.fillStyle = "#fff";
        ctx.font = "bold 32px monospace";
        ctx.fillText("Game Over", 60, 160);
      }
    }, [snake, food, running, score, gameOver]);

    return (
      <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-80">
        <div className="bg-black rounded-lg p-2 sm:p-6 flex flex-col items-center shadow-2xl w-full max-w-xs sm:min-w-[370px] sm:min-h-[370px]">
          <span className="text-green-400 font-bold text-lg sm:text-xl mb-2">Snake</span>
          <canvas
            ref={canvasRef}
            width={320}
            height={320}
            style={{ border: "2px solid #22c55e", background: "#000", width: '90vw', maxWidth: 320, height: '90vw', maxHeight: 320 }}
            tabIndex={0}
          />
          <div className="mt-2 text-white text-xs sm:text-sm">Contrôles : flèches. Quitter : bouton Fermer.</div>
          {!started && (
            <button
              className="mt-4 px-3 py-2 sm:px-4 sm:py-2 bg-green-500 text-white rounded hover:bg-green-600 text-base"
              onClick={() => { setStarted(true); setRunning(true); }}
            >
              Commencer
            </button>
          )}
          {gameOver && (
            <button
              className="mt-4 px-3 py-2 sm:px-4 sm:py-2 bg-green-500 text-white rounded hover:bg-green-600 text-base"
              onClick={resetGame}
            >
              Rejouer
            </button>
          )}
          <button
            className="mt-4 px-3 py-2 sm:px-4 sm:py-2 bg-green-200 text-black rounded hover:bg-green-300 text-base"
            onClick={() => { setRunning(false); onClose(); }}
          >
            Fermer
          </button>
        </div>
      </div>
    );
  }

  // Jeu du morpion (Tic-Tac-Toe) avec choix du niveau
  function TicTacToe({ onClose }) {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [xIsNext, setXIsNext] = useState(true);
    const [winner, setWinner] = useState(null);
    const [draw, setDraw] = useState(false);
    const [level, setLevel] = useState("facile");
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
    useEffect(() => {
      for (const [a, b, c] of lines) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
          setWinner(board[a]);
          return;
        }
      }
      if (board.every(cell => cell)) setDraw(true);
    }, [board]);
    // IA selon niveau
    useEffect(() => {
      if (!xIsNext && !winner && !draw) {
        let move;
        const empty = board.map((v, i) => v ? null : i).filter(v => v !== null);
        if (level === "facile") {
          move = empty[Math.floor(Math.random() * empty.length)];
        } else if (level === "moyen") {
          // Moyen : prend victoire si possible, sinon random
          move = findBestMove(board, "O", false) ?? empty[Math.floor(Math.random() * empty.length)];
        } else {
          // Difficile : minimax
          move = findBestMove(board, "O", true) ?? empty[Math.floor(Math.random() * empty.length)];
        }
        setTimeout(() => {
          setBoard(b => b.map((v, i) => i === move ? "O" : v));
          setXIsNext(true);
        }, 400);
      }
    }, [xIsNext, winner, draw, board, level]);
    // Trouve le meilleur coup (victoire immédiate ou minimax)
    function findBestMove(b, player, minimax) {
      // Victoire immédiate
      for (const [a, b2, c] of lines) {
        const arr = [a, b2, c];
        const vals = arr.map(i => b[i]);
        if (vals.filter(v => v === player).length === 2 && vals.includes(null)) {
          return arr[vals.indexOf(null)];
        }
      }
      if (!minimax) return null;
      // Minimax
      function mm(board, isMax) {
        for (const [a, b2, c] of lines) {
          if (board[a] && board[a] === board[b2] && board[a] === board[c]) {
            return board[a] === "O" ? 1 : -1;
          }
        }
        if (board.every(cell => cell)) return 0;
        const empty = board.map((v, i) => v ? null : i).filter(v => v !== null);
        let best = isMax ? -Infinity : Infinity;
        for (const idx of empty) {
          const newBoard = board.slice();
          newBoard[idx] = isMax ? "O" : "X";
          const score = mm(newBoard, !isMax);
          if (isMax) best = Math.max(best, score);
          else best = Math.min(best, score);
        }
        return best;
      }
      let bestScore = -Infinity, bestMove = null;
      const empty = b.map((v, i) => v ? null : i).filter(v => v !== null);
      for (const idx of empty) {
        const newBoard = b.slice();
        newBoard[idx] = "O";
        const score = mm(newBoard, false);
        if (score > bestScore) {
          bestScore = score;
          bestMove = idx;
        }
      }
      return bestMove;
    }
    const handleClick = (i) => {
      if (board[i] || winner || draw || !xIsNext) return;
      setBoard(board.map((v, idx) => idx === i ? "X" : v));
      setXIsNext(false);
    };
    const reset = () => {
      setBoard(Array(9).fill(null));
      setXIsNext(true);
      setWinner(null);
      setDraw(false);
    };
    return (
      <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-80">
        <div className="bg-black rounded-lg p-2 sm:p-6 flex flex-col items-center shadow-2xl w-full max-w-xs sm:min-w-[320px] sm:min-h-[400px]">
          <span className="text-green-400 font-bold text-lg sm:text-xl mb-2">Morpion (Tic-Tac-Toe)</span>
          <div className="mb-2">
            <label className="text-white mr-2">Niveau IA :</label>
            <select value={level} onChange={e => setLevel(e.target.value)} className="bg-gray-800 text-white rounded px-2 py-1">
              <option value="facile">Facile</option>
              <option value="moyen">Moyen</option>
              <option value="difficile">Difficile</option>
            </select>
          </div>
          <div className="grid grid-cols-3 gap-1 sm:gap-2 mb-4">
            {board.map((cell, i) => (
              <button
                key={i}
                className="w-12 h-12 sm:w-16 sm:h-16 text-2xl sm:text-3xl font-bold rounded bg-gray-900 border-2 border-green-400 text-white flex items-center justify-center hover:bg-green-900"
                onClick={() => handleClick(i)}
                disabled={!!cell || winner || draw || !xIsNext}
              >
                {cell}
              </button>
            ))}
          </div>
          {winner && <div className="text-green-300 mb-2">{winner === "X" ? "Tu as gagné !" : "L'IA a gagné !"}</div>}
          {draw && !winner && <div className="text-yellow-300 mb-2">Match nul !</div>}
          <button className="mt-2 px-3 py-2 sm:px-4 sm:py-2 bg-green-500 text-white rounded hover:bg-green-600 text-base" onClick={reset}>Rejouer</button>
          <button className="mt-2 px-3 py-2 sm:px-4 sm:py-2 bg-green-200 text-black rounded hover:bg-green-300 text-base" onClick={onClose}>Fermer</button>
        </div>
      </div>
    );
  }

  // Ajout du composant 2048
  function Game2048({ onClose }) {
    const [board, setBoard] = useState([
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ]);
    const [score, setScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [won, setWon] = useState(false);
    const size = 4;

    // Ajoute un 2 ou 4 aléatoirement
    function addRandomTile(b) {
      const empty = [];
      for (let i = 0; i < size; i++) for (let j = 0; j < size; j++) if (b[i][j] === 0) empty.push([i, j]);
      if (empty.length === 0) return b;
      const [i, j] = empty[Math.floor(Math.random() * empty.length)];
      b[i][j] = Math.random() < 0.9 ? 2 : 4;
      return b;
    }

    // Initialisation
    useEffect(() => {
      let b = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
      ];
      b = addRandomTile(addRandomTile(b));
      setBoard(b.map(row => row.slice()));
      setScore(0);
      setGameOver(false);
      setWon(false);
    }, []);

    // Mouvement
    function move(dir) {
      if (gameOver || won) return;
      let moved = false;
      let b = board.map(row => row.slice());
      let s = score;
      function slide(row) {
        let arr = row.filter(x => x);
        for (let i = 0; i < arr.length - 1; i++) {
          if (arr[i] === arr[i + 1]) {
            arr[i] *= 2;
            s += arr[i];
            arr[i + 1] = 0;
          }
        }
        arr = arr.filter(x => x);
        while (arr.length < size) arr.push(0);
        return arr;
      }
      if (dir === 'left') {
        for (let i = 0; i < size; i++) {
          const newRow = slide(b[i]);
          if (b[i].join() !== newRow.join()) moved = true;
          b[i] = newRow;
        }
      } else if (dir === 'right') {
        for (let i = 0; i < size; i++) {
          const rev = slide(b[i].slice().reverse());
          if (b[i].join() !== rev.slice().reverse().join()) moved = true;
          b[i] = rev.slice().reverse();
        }
      } else if (dir === 'up') {
        for (let j = 0; j < size; j++) {
          let col = b.map(row => row[j]);
          const newCol = slide(col);
          if (col.join() !== newCol.join()) moved = true;
          for (let i = 0; i < size; i++) b[i][j] = newCol[i];
        }
      } else if (dir === 'down') {
        for (let j = 0; j < size; j++) {
          let col = b.map(row => row[j]).reverse();
          const newCol = slide(col);
          if (b.map(row => row[j]).join() !== newCol.slice().reverse().join()) moved = true;
          for (let i = 0; i < size; i++) b[i][j] = newCol.slice().reverse()[i];
        }
      }
      if (moved) {
        b = addRandomTile(b);
        setBoard(b.map(row => row.slice()));
        setScore(s);
        if (b.flat().includes(2048)) setWon(true);
        else if (!canMove(b)) setGameOver(true);
      }
    }

    // Peut-on encore jouer ?
    function canMove(b) {
      for (let i = 0; i < size; i++) for (let j = 0; j < size; j++) {
        if (b[i][j] === 0) return true;
        if (i < size - 1 && b[i][j] === b[i + 1][j]) return true;
        if (j < size - 1 && b[i][j] === b[i][j + 1]) return true;
      }
      return false;
    }

    // Contrôles clavier
    useEffect(() => {
      const handle = (e) => {
        if (e.key === 'ArrowLeft') move('left');
        else if (e.key === 'ArrowRight') move('right');
        else if (e.key === 'ArrowUp') move('up');
        else if (e.key === 'ArrowDown') move('down');
      };
      window.addEventListener('keydown', handle);
      return () => window.removeEventListener('keydown', handle);
    });

    // Reset
    function reset() {
      let b = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
      ];
      b = addRandomTile(addRandomTile(b));
      setBoard(b.map(row => row.slice()));
      setScore(0);
      setGameOver(false);
      setWon(false);
    }

    // Couleur des cases
    function tileColor(val) {
      const colors = {
        0: '#222', 2: '#eee4da', 4: '#ede0c8', 8: '#f2b179', 16: '#f59563', 32: '#f67c5f', 64: '#f65e3b',
        128: '#edcf72', 256: '#edcc61', 512: '#edc850', 1024: '#edc53f', 2048: '#edc22e',
      };
      return colors[val] || '#333';
    }

    return (
      <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-80">
        <div className="bg-black rounded-lg p-2 sm:p-6 flex flex-col items-center shadow-2xl w-full max-w-xs sm:min-w-[370px] sm:min-h-[420px]">
          <span className="text-green-400 font-bold text-lg sm:text-xl mb-2">2048</span>
          <div className="mb-2 text-white">Score : {score}</div>
          <div className="grid grid-cols-4 gap-1 sm:gap-2 mb-4">
            {board.flat().map((val, i) => (
              <div key={i} className="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center text-lg sm:text-2xl font-bold rounded" style={{ background: tileColor(val), color: val > 4 ? '#fff' : '#222' }}>
                {val !== 0 ? val : ''}
              </div>
            ))}
          </div>
          {won && <div className="text-green-300 mb-2">Bravo, tu as fait 2048 !</div>}
          {gameOver && !won && <div className="text-red-400 mb-2">Perdu !</div>}
          <button className="mt-2 px-3 py-2 sm:px-4 sm:py-2 bg-green-500 text-white rounded hover:bg-green-600 text-base" onClick={reset}>Rejouer</button>
          <button className="mt-2 px-3 py-2 sm:px-4 sm:py-2 bg-green-200 text-black rounded hover:bg-green-300 text-base" onClick={onClose}>Fermer</button>
          <div className="mt-2 text-white text-xs">Utilise les flèches du clavier pour jouer.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black text-white font-mono w-screen h-screen min-h-screen min-w-screen p-2 sm:p-8 box-border overflow-auto relative">
      {history.map((entry, idx) => (
        <div key={idx}>
          <div className="flex items-center flex-wrap">
            {prompt()}
            <span className="break-all">{entry.cmd}</span>
          </div>
          {entry.output && (
            <div
              className="whitespace-pre-wrap ml-4 sm:ml-8 break-words"
              dangerouslySetInnerHTML={{ __html: entry.output.replace(/text-cyan-400/g, "text-green-400") }}
            />
          )}
        </div>
      ))}
      <div className="flex items-center flex-wrap">
        {prompt()}
        <input
          ref={inputRef}
          value={input}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          onSelect={handleSelect}
          onMouseDown={handleMouseDown}
          className="bg-transparent border-none text-white outline-none font-mono font-normal w-full sm:w-3/4 ml-1 text-base sm:text-base"
          autoFocus
          disabled={isGameOpen}
          style={{ minWidth: 0 }}
        />
      </div>
      {showWheel && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-70">
          <div className="bg-white rounded-lg p-2 sm:p-8 flex flex-col items-center shadow-2xl w-full max-w-[98vw] sm:min-w-[650px] sm:min-h-[650px]">
            <span className="text-black font-bold text-lg sm:text-xl mb-2 sm:mb-6 text-center">🎉 Tu as exploité la faille !!! 🎉</span>
            <span className="text-gray-700 mb-2 sm:mb-4 text-center">Pour ta persévérance je t'offre un cadeau !</span><br />
            <div className="relative mb-2 sm:mb-6 w-[90vw] max-w-[450px] h-[90vw] max-h-[450px] flex items-center justify-center">
              {/* Flèche fixe EN HAUT de la roue, pointe vers le sud */}
              <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <svg width="36" height="36" className="sm:w-12 sm:h-12">
                  <polygon points="18,36 30,6 6,6" fill="#4ade80" stroke="#166534" strokeWidth="3" />
                </svg>
              </div>
              {/* Roue SVG responsive */}
              <div
                className="w-[90vw] max-w-[450px] h-[90vw] max-h-[450px] flex items-center justify-center rounded-full overflow-hidden bg-white"
                style={{
                  transition: spinning ? undefined : "transform 0.5s",
                  transform: `rotate(${wheelRotation}deg)`,
                }}
              >
                <svg width="100%" height="100%" viewBox="0 0 420 420" style={{ borderRadius: "50%" }}>
                  <g>
                    {displayPrizes.map((label, i) => {
                      const angle = (360 / WHEEL_SIZE) * i;
                      const nextAngle = (360 / WHEEL_SIZE) * (i + 1);
                      const r = 185;
                      const x1 = 210 + r * Math.cos((Math.PI * angle) / 180);
                      const y1 = 210 + r * Math.sin((Math.PI * angle) / 180);
                      const x2 = 210 + r * Math.cos((Math.PI * nextAngle) / 180);
                      const y2 = 210 + r * Math.sin((Math.PI * nextAngle) / 180);
                      const color = i % 2 === 0 ? "#4ade80" : "#bbf7d0";
                      const largeArc = nextAngle - angle > 180 ? 1 : 0;
                      const midAngle = angle + (nextAngle - angle) / 2;
                      const textRadius = 120;
                      const textX = 210 + textRadius * Math.cos(Math.PI * midAngle / 180);
                      const textY = 210 + textRadius * Math.sin(Math.PI * midAngle / 180);
                      return (
                        <g key={i}>
                          <path
                            d={`M210,210 L${x1},${y1} A${r},${r} 0 ${largeArc} 1 ${x2},${y2} Z`}
                            fill={color}
                            stroke="#166534"
                            strokeWidth="2"
                          />
                          <text
                            x={textX}
                            y={textY}
                            textAnchor="middle"
                            alignmentBaseline="middle"
                            fontSize="13"
                            fill="#166534"
                            transform={`rotate(${midAngle},${textX},${textY})`}
                            style={{ pointerEvents: "none" }}
                          >
                            {label}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                </svg>
              </div>
            </div>
            <button
              className="mt-2 px-3 py-2 sm:px-4 sm:py-2 bg-green-500 text-white rounded hover:bg-green-600 text-base sm:text-lg"
              onClick={() => {
                if (!spinning && !prize) {
                  wheelSound.currentTime = 0;
                  wheelSound.play();
                  handleSpin();
                }
              }}
              disabled={!!prize || spinning}
            >
              {prize ? "Roue arrêtée" : spinning ? "En cours..." : "Lancer la roue"}
            </button>
            {prize && (
              <div className="mt-4 sm:mt-6 text-center">
                <div className="text-green-600 font-bold text-base sm:text-lg mb-2">Bravo tu as absolument rien gagné !</div>
              </div>
            )}
            <button
              className="mt-4 sm:mt-6 px-3 py-2 sm:px-4 sm:py-2 bg-green-200 text-black rounded hover:bg-green-300 text-base sm:text-lg"
              onClick={() => { setShowWheel(false); setPrize(null); setWheelRotation(0); setSpinning(false); setSpinStart(null); }}
            >
              Fermer
            </button>
          </div>
        </div>
      )}
      {showSnake && (
        <SnakeGame onClose={() => setShowSnake(false)} />
      )}
      {showTicTacToe && (
        <TicTacToe onClose={() => setShowTicTacToe(false)} />
      )}
      {show2048 && (
        <Game2048 onClose={() => setShow2048(false)} />
      )}
    </div>
  );
};

export default Terminal;