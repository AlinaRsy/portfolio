import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import type { Container } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
export const Particle = () => {
    const [init, setInit] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine) => {

            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    const particlesLoaded = async (container?: Container): Promise<void> => {
        console.log(container);
    };

    return (
        <>
            {init && <Particles
                id="tsparticles"
                particlesLoaded={particlesLoaded}
                options={{
                    fpsLimit: 120,
                    interactivity: {
                        events: {
                            onHover: {
                                enable: true,
                                mode: "repulse",
                            },
                            resize: {
                                enable: true
                            },
                        },
                        modes: {
                            push: {
                                quantity: 9,
                            },
                            repulse: {
                                distance: 100,
                                duration: 0.8,
                            },
                        },
                    },
                    particles: {
                        color: {
                            value: `#a8a8a8`,
                        },
                        links: {
                            color: `#bababa`,
                            distance: 400,
                            enable: true,
                            opacity: 0.5,
                            width: 1,
                        },
                        move: {
                            direction: "none",
                            enable: true,
                            outModes: {
                                default: "bounce",
                            },
                            random: false,
                            speed: 2,
                            straight: false,
                        },
                        number: {
                            density: {
                                enable: true,
                                width: 1920,
                                height: 1080
                            },
                            value: 40,
                        },
                        opacity: {
                            value: 0.7,
                        },
                        shape: {
                            type: "star",
                        },
                        size: {
                            value: { min: 3, max: 5 },
                        },
                    },
                    detectRetina: true,
                }}
            />}
        </>
    );
};
// };