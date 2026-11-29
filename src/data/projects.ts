import { HighlightedProject } from "../models/HighlightedProject";

export const highlightedProjects: HighlightedProject[] = [
    new HighlightedProject(
        "Javascript chess engine with GUI",
        "A simple chess engine written in javascript, paired with a graphical interface created using P5.js.",
        "highlighted/chess.png",
        "https://github.com/dewaeq/p5-chess",
        "https://chess.dewaeq.com",
    ),
    new HighlightedProject(
        "Mannile Master",
        "A strong opponent for the card game manille. It uses my custom made Information Set Monte Carlo Tree Search library (see <a href='https://github.com/dewaeq/ismcts'>here</a>). The user interface is created with egui.",
        "highlighted/manille-master.png",
        "https://github.com/dewaeq/manille-master",
        null,
    ),
    new HighlightedProject(
        "Scylla",
        "One of my old toy RC cars, completely stripped and with new electronics. It now is an autonomous vehicle that can localise itself using a LiDAR and an IMU.",
        "highlighted/scylla.jpg",
        "https://github.com/dewaeq/scylla",
        null,
    ),
];