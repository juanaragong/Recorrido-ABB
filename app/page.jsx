"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ABBRecorridosAnimacion() {
  const [orden, setOrden] = useState([]);
  const [recorrido, setRecorrido] = useState("");
  const [narracion, setNarracion] = useState("");

  const arbol = {
    valor: 8,
    izquierda: {
      valor: 4,
      izquierda: { valor: 2 },
      derecha: { valor: 6 },
    },
    derecha: {
      valor: 12,
      izquierda: { valor: 10 },
      derecha: { valor: 14 },
    },
  };

  const recorrerPreOrden = (nodo, arr = []) => {
    if (!nodo) return arr;
    arr.push(nodo.valor);
    recorrerPreOrden(nodo.izquierda, arr);
    recorrerPreOrden(nodo.derecha, arr);
    return arr;
  };

  const recorrerInOrden = (nodo, arr = []) => {
    if (!nodo) return arr;
    recorrerInOrden(nodo.izquierda, arr);
    arr.push(nodo.valor);
    recorrerInOrden(nodo.derecha, arr);
    return arr;
  };

  const recorrerPostOrden = (nodo, arr = []) => {
    if (!nodo) return arr;
    recorrerPostOrden(nodo.izquierda, arr);
    recorrerPostOrden(nodo.derecha, arr);
    arr.push(nodo.valor);
    return arr;
  };

  const animarRecorrido = (tipo) => {
    let resultado = [];
    let pasosNarracion = [];

    if (tipo === "PreOrden") {
      resultado = recorrerPreOrden(arbol);
      pasosNarracion = [
        "Comenzamos visitando la raíz (8).",
        "Vamos a la izquierda al nodo 4.",
        "Descendemos al nodo 2 (hoja izquierda).",
        "Regresamos y vamos al nodo 6.",
        "Ahora pasamos al lado derecho al nodo 12.",
        "Visitamos su hijo izquierdo (10).",
        "Terminamos con el hijo derecho (14).",
      ];
    }

    if (tipo === "InOrden") {
      resultado = recorrerInOrden(arbol);
      pasosNarracion = [
        "Vamos al extremo izquierdo (2).",
        "Subimos y visitamos el nodo 4.",
        "Pasamos al hijo derecho (6).",
        "Regresamos a la raíz (8).",
        "Avanzamos al nodo derecho (10).",
        "Subimos al nodo 12.",
        "Y finalizamos con el nodo 14.",
      ];
    }

    if (tipo === "PostOrden") {
      resultado = recorrerPostOrden(arbol);
      pasosNarracion = [
        "Comenzamos en el extremo izquierdo (2).",
        "Regresamos y visitamos el nodo 6.",
        "Subimos para visitar el nodo 4.",
        "Ahora cruzamos al lado derecho (10).",
        "Seguimos con el nodo 14.",
        "Subimos al nodo 12.",
        "Y finalizamos en la raíz (8).",
      ];
    }

    setRecorrido(tipo);
    setOrden([]);
    setNarracion("");

    resultado.forEach((v, i) => {
      setTimeout(() => {
        setOrden((prev) => [...prev, v]);
        setNarracion(pasosNarracion[i]);
      }, i * 1500);
    });
  };

  const nodos = [
    { valor: 8, x: 300, y: 50 },
    { valor: 4, x: 150, y: 150 },
    { valor: 12, x: 450, y: 150 },
    { valor: 2, x: 80, y: 250 },
    { valor: 6, x: 220, y: 250 },
    { valor: 10, x: 380, y: 250 },
    { valor: 14, x: 520, y: 250 },
  ];

  const conexiones = [
    { from: 8, to: 4 },
    { from: 8, to: 12 },
    { from: 4, to: 2 },
    { from: 4, to: 6 },
    { from: 12, to: 10 },
    { from: 12, to: 14 },
  ];

  return (
    <div className="flex flex-col items-center p-6 bg-gradient-to-b from-yellow-50 to-yellow-100 min-h-screen">
      <div className="flex items-center mb-6 gap-4">
        <img src="/logo_oficial_tec_lerdo_nov2017_transparente.png" width={100} height={100} alt="Logo Tec Lerdo" />
        <div className="text-center">
          <h1 className="text-3xl font-bold text-brown-800">Recorridos en Árbol Binario de Búsqueda</h1>
          <p className="text-lg font-semibold text-gray-700">Materia: Estructura de Datos</p>
          <p className="text-md text-gray-600">Docente: Juan Aragón</p>
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <button onClick={() => animarRecorrido("PreOrden")} className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
          PreOrden
        </button>
        <button onClick={() => animarRecorrido("InOrden")} className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
          InOrden
        </button>
        <button onClick={() => animarRecorrido("PostOrden")} className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600">
          PostOrden
        </button>
      </div>

      <div className="relative w-[650px] h-[400px] border rounded-lg bg-white shadow-lg">
        <svg className="absolute w-full h-full top-0 left-0" xmlns="http://www.w3.org/2000/svg">
          {conexiones.map((c, i) => {
            const origen = nodos.find((n) => n.valor === c.from);
            const destino = nodos.find((n) => n.valor === c.to);
            return (
              <line
                key={i}
                x1={origen.x + 24}
                y1={origen.y + 24}
                x2={destino.x + 24}
                y2={destino.y + 24}
                stroke="#8B4513"
                strokeWidth="3"
              />
            );
          })}
        </svg>

        {nodos.map((n) => (
          <motion.div
            key={n.valor}
            className={`absolute flex items-center justify-center rounded-full w-12 h-12 border text-lg font-bold ${
              orden.includes(n.valor) ? "bg-green-500 text-white" : "bg-gray-200"
            }`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            style={{ left: n.x, top: n.y }}
          >
            {n.valor}
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-6 text-center text-lg font-semibold text-brown-700"
        key={narracion}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {narracion}
      </motion.div>

      <div className="mt-4 w-80 text-center bg-yellow-50 shadow-md border border-yellow-300 p-4 rounded-lg">
        <p className="text-lg font-semibold text-brown-700">Recorrido {recorrido}</p>
        <p className="mt-2 text-gray-700">{orden.join(" → ")}</p>
      </div>
    </div>
  );
}
