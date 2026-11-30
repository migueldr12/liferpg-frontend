import React, { createContext, useContext } from 'react';

// Mascota y id del jugador de la sesión: AppLayout ya los carga para la cabecera y las pantallas
// los reutilizan para dibujar "tu" mascota (en vez de una fija) sin pedirlos otra vez.
const MyMascotContext = createContext({ mascot: null, userId: null });

export const MyMascotProvider = MyMascotContext.Provider;
export const useMyMascot = () => useContext(MyMascotContext);
