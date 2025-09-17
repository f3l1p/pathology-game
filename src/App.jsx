import { useState, useEffect } from "react";

function App() {
  const [step, setStep] = useState(0);
  const [timer, setTimer] = useState(5);

  // Reinicia el timer cuando entres en step 2 o 5
  useEffect(() => {
    if (step === 2 || step === 5) {
      setTimer(5);
    }
  }, [step]);

  // Cuenta regresiva del timer en step 2 y 5
  useEffect(() => {
    let interval;
    if ((step === 2 || step === 5) && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const Mesa = ({ children }) => {
    return (
      <div className="bg-slate-100 w-full h-48 flex items-center justify-center gap-6 rounded-lg shadow-inner">
        {children}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 font-sans">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-lg text-center">
        <h1 className="text-2xl font-bold mb-6 text-blue-800">
          Mini juego de Patología 🧪
        </h1>

        {/* Paso 0 */}
        {step === 0 && (
          <>
            <p className="mb-6">Hemos encontrado un pedazo de cáncer!</p>
            <div className="flex flex-col gap-4 items-center">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
              >
                Extraer y enviar a patología
              </button>
              <img
                src="images/surgeon.png"
                alt="Cirujano"
                className="w-32 cursor-pointer hover:scale-110 transition"
              />
            </div>
          </>
        )}

        {/* Paso 1 */}
        {step === 1 && (
          <>
            <p className="mb-2">Patologo, Has recibido una pieza de pulmón</p>
            <p className="mb-6">
              Coloquemos la muestra en formol para que sea mas facil de tallar
            </p>
            <button
              onClick={() => setStep(2)}
              className="mb-6 px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
            >
              Colocar la pieza en formol
            </button>
            <Mesa>
              <img
                src="images/meat.png"
                alt="Pulmón"
                className="w-32 cursor-pointer hover:scale-105 transition"
              />
            </Mesa>
          </>
        )}

        {/* Paso 2 */}
        {step === 2 && (
          <>
            <p className="mb-6 text-lg font-medium">
              El pulmón está en formol ({timer}s restantes)
            </p>
            {timer === 0 ? (
              <button
                onClick={() => setStep(3)}
                className="mb-6 px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
              >
                Listo para tallar
              </button>
            ) : (
              <button
                disabled
                className="mb-6 px-4 py-2 bg-gray-400 text-white rounded-lg shadow"
              >
                Esperando...
              </button>
            )}
            <Mesa>
              <div className="relative w-32 h-40 border-4 border-blue-300 rounded-xl overflow-hidden flex items-end justify-center shadow-inner">
                {/* Agua dentro del tarro */}
                <div className="absolute bottom-0 w-full h-2/3 bg-blue-100/50"></div>

                {/* Carne flotando dentro */}
                <img
                  src="images/meat.png"
                  alt="Pulmón"
                  className="w-24 z-10 cursor-pointer hover:scale-105 transition"
                  onClick={() => setStep(3)}
                />

                {/* Efecto de borde tipo vidrio */}
                <div className="absolute inset-0 border-2 border-blue-200 rounded-xl pointer-events-none"></div>
              </div>
            </Mesa>
          </>
        )}

        {/* Paso 3 */}
        {step === 3 && (
          <>
            <p className="mb-6">
              Ahora el pulmon ya esta duro y listo para la talla
            </p>
            <button
              onClick={() => setStep(4)}
              className="mb-6 px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
            >
              Tallar pieza
            </button>
            <div className="flex flex-col gap-4 items-center">
              <Mesa>
                <img
                  src="images/meat.png"
                  alt="Pulmón"
                  className="w-32 cursor-pointer hover:scale-105 transition"
                  onClick={() => setStep(4)}
                />
                <img
                  src="images/knife.png"
                  alt="Cuchillo"
                  className="w-20 cursor-pointer hover:rotate-12 transition"
                  onClick={() => setStep(4)}
                />
              </Mesa>
            </div>
          </>
        )}

        {/* Paso 4 */}
        {step === 4 && (
          <>
            <p className="mb-6">
              Hemos realizado una talla de donde vemos que esta el cancer.
            </p>
            <button
              onClick={() => setStep(5)}
              className="mb-6 px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
            >
              Pasar al equipo de tecnicos
            </button>
            <div className="flex flex-col gap-4 items-center">
              <Mesa>
                <img
                  src="images/meat.png"
                  alt="Pulmón"
                  className="w-32 cursor-pointer hover:scale-105 transition"
                  onClick={() => setStep(5)}
                />
                <img
                  src="images/piece.png"
                  alt="Pulmón"
                  className="w-32 cursor-pointer hover:scale-105 transition"
                  onClick={() => setStep(5)}
                />
              </Mesa>
            </div>
          </>
        )}

        {/* Paso 5 */}
        {step === 5 && (
          <>
            <p className="mb-6 text-lg font-medium">
              La pieza esta siendo tratada ({timer}s restantes)
            </p>
            {timer === 0 ? (
              <button
                onClick={() => setStep(6)}
                className="mb-6 px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
              >
                Listo para lámina
              </button>
            ) : (
              <button
                disabled
                className="mb-6 px-4 py-2 bg-gray-400 text-white rounded-lg shadow"
              >
                Esperando...
              </button>
            )}
            <div className="flex justify-center">
              <img
                src="images/formol.png"
                alt="Formol"
                className="w-20 h-20 mt-4 cursor-pointer hover:scale-105 transition"
              />
              <img
                src="images/scientist.png"
                alt="Formol"
                className="w-32 mt-4 cursor-pointer hover:scale-105 transition"
              />
            </div>
          </>
        )}

        {/* Paso 6 */}
        {step === 6 && (
          <>
            <p className="mb-6">Coloca la muestra en el microscopio</p>
            <button
              onClick={() => setStep(7)}
              className="mb-6 px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
            >
              Colocar muestra en microscopio y analizar
            </button>
            <Mesa>
              <img
                src="images/glass.png"
                alt="Microscopio"
                className="w-32 cursor-pointer hover:scale-110 transition"
                onClick={() => setStep(7)}
              />
              <img
                src="images/microscope.png"
                alt="Microscopio"
                className="w-32 cursor-pointer hover:scale-110 transition"
                onClick={() => setStep(7)}
              />
            </Mesa>
          </>
        )}

        {/* Paso 7 - Buscar el cancer */}
        {step === 7 && (
          <>
            <p className="mb-6 text-lg font-semibold text-purple-700">
              Observa la lámina y encuentra las células cancerosas 🔬
            </p>

            <div className="relative mx-auto w-64 h-64 bg-pink-100 rounded-full border-4 border-pink-400 shadow-lg">
              {Array.from({ length: 12 }).map((_, i) => {
                const isCancer = i === 3;
                const size = isCancer ? 12 + Math.random() * 8 : 10;

                const CONTAINER_SIZE = 256;
                const MARGIN = 30;

                const maxPos = CONTAINER_SIZE - MARGIN - size;

                const x = Math.random() * (maxPos - MARGIN) + MARGIN;
                const y = Math.random() * (maxPos - MARGIN) + MARGIN;

                const borderRadius = isCancer
                  ? "rounded-[40%]"
                  : "rounded-full";

                return (
                  <div
                    key={i}
                    onClick={() => {
                      if (isCancer)
                        alert(
                          "¡Bien! Hemos encontrado el cáncer lejos del borde!"
                        );
                      else alert("No es cancer, sigue buscando...");
                    }}
                    className={`absolute ${borderRadius} cursor-pointer`}
                    style={{
                      width: `${size}px`,
                      height: `${size}px`,
                      backgroundColor: isCancer ? "#D6336C" : "#F5A3B7",
                      border: "2px solid",
                      borderColor: isCancer ? "#9B2C5F" : "#F5A3B7",
                      left: `${x}px`,
                      top: `${y}px`,
                    }}
                  ></div>
                );
              })}
            </div>

            <button
              onClick={() => setStep(0)}
              className="mt-6 px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
            >
              Reiniciar juego
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
