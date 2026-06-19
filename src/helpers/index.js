export const formatearCantidad = cantidad => {
    return Number(cantidad).toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD'
    });
};

export const formatearFecha = fecha => {
    const fechaNueva = new Date(fecha);
    const opciones = {
        year: 'numeric',
        month: 'long',
        day: '2-digit'
    };

    try {
        return fechaNueva.toLocaleDateString('es-ES', opciones);
    } catch {
        const meses = [
            'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
            'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
        ];
        const dia = String(fechaNueva.getDate()).padStart(2, '0');
        const mes = meses[fechaNueva.getMonth()];
        const anio = fechaNueva.getFullYear();
        return `${dia} de ${mes} de ${anio}`;
    }
};

export const generarId = () => {
    const random = Math.random().toString(36).substr(2);
    const fecha = Date.now().toString(36);
    return random + fecha;
};

export const diccionarioIconos = {
    Ahorro: require('../../img/img/icono_ahorro.png'),
    Comida: require('../../img/img/icono_comida.png'),
    Casa: require('../../img/img/icono_casa.png'),
    Gastos: require('../../img/img/icono_gastos.png'),
    Ocio: require('../../img/img/icono_ocio.png'),
    Salud: require('../../img/img/icono_salud.png'),
    Suscripciones: require('../../img/img/icono_suscripciones.png')
};
