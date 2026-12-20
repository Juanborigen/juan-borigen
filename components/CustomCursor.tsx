'use client'
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const HOVER_SELECTOR = "a, button, [data-cursor='hover']";

export default function CustomCursor() {
    const size = 15;
    const circle = useRef(null);
    const mouse = useRef({
        x: 0,
        y: 0,
    })
    const delayedMouse = useRef({
        x: 0,
        y: 0,
    })

    const manageMouseMove = (e:MouseEvent) => {
        const { clientX, clientY } = e;
    
        mouse.current = {
            x: clientX,
            y: clientY
        }
    }

    const lerp = (x:number, y:number, a:number) => x * (1 - a) + y * a;

    const moveCircle = (x:number, y:number) => {
        gsap.set(circle.current, {x, y, xPercent: -50, yPercent: -50})
    }

    // Id del frame pendiente, para cancelar el loop al desmontar
    const frameId = useRef<number | null>(null);

    const animate = () => {
        const { x, y } = delayedMouse.current;

        delayedMouse.current = {
            x: lerp(x, mouse.current.x, 0.090),
            y: lerp(y, mouse.current.y, 0.090)
        }

        moveCircle(delayedMouse.current.x, delayedMouse.current.y);
        frameId.current = window.requestAnimationFrame(animate);
    }

    useEffect(() => {
        animate();
        window.addEventListener("mousemove", manageMouseMove);

        const scaleUp = () => {
            gsap.to(circle.current, { scale: 1.6, duration: .8, ease: "power3.out", backgroundColor: "transparent" });
        };

        const scaleDown = () => {
            gsap.to(circle.current, { scale: 1, duration: .8, ease: "power3.out", backgroundColor: "#FFFFFF" });
        };

        // Delegación: cubre elementos montados después (navegación client-side)
        let hoveredTarget: Element | null = null;

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target instanceof Element ? e.target.closest(HOVER_SELECTOR) : null;
            if (target === hoveredTarget) return;

            hoveredTarget = target;
            if (target) scaleUp();
            else scaleDown();
        };

        // Sale de la ventana: vuelve al tamaño normal
        const handleMouseOut = (e: MouseEvent) => {
            if (e.relatedTarget || !hoveredTarget) return;
            hoveredTarget = null;
            scaleDown();
        };

        document.addEventListener("mouseover", handleMouseOver);
        document.addEventListener("mouseout", handleMouseOut);

        return () => {
            if (frameId.current !== null) window.cancelAnimationFrame(frameId.current);
            window.removeEventListener("mousemove", manageMouseMove);
            document.removeEventListener("mouseover", handleMouseOver);
            document.removeEventListener("mouseout", handleMouseOut);
        };
    }, []);

    return(
        <div 
            ref={circle}
            className="fixed z-50 flex top-0 left-0 rounded-full border-1 border-white bg-white mix-blend-difference pointer-events-none"
            style={{
                width: size,
                height: size,
            }}
        >
        </div>
    )
}