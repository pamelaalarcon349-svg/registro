// models/ValidacionModel.js

class ValidacionModel {
    /**
     * Valida un campo vacío
     */
    static esCampoVacio(valor) {
        return !valor || valor.trim() === '';
    }

    /**
     * Valida que un select no tenga la opción por defecto
     */
    static esSeleccionInvalida(valor) {
        return !valor || valor === 'SELECCIONA' || valor === '';
    }

     /**
     * Valida CURP (SOLO longitud, SIN formato)
     */
    static validarCURP(curp) {
        if (!curp || curp.trim() === '') {
            return { valido: false, mensaje: 'La CURP es obligatoria' };
        }
        
        const curpLimpio = curp.trim().toUpperCase();
        if (curpLimpio.length !== 18) {
            return { valido: false, mensaje: 'La CURP debe tener exactamente 18 caracteres' };
        }
        
        // ✅ SOLO VALIDA LONGITUD - NO VALIDA FORMATO
        return { valido: true, mensaje: 'CURP válida' };
    }


    /**
     * Valida el formato de email
     */
    static validarEmail(email) {
        if (!email || email.trim() === '') {
            return { valido: false, mensaje: 'El correo electrónico es obligatorio' };
        }
        
        if (!email.includes('@')) {
            return { valido: false, mensaje: 'El correo electrónico debe contener "@"' };
        }
        
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            return { valido: false, mensaje: 'Formato de correo electrónico inválido' };
        }
        
        return { valido: true, mensaje: 'Correo válido' };
    }

    /**
     * Valida un teléfono (solo números, 7-15 dígitos)
     */
    static validarTelefono(telefono) {
        if (!telefono || telefono.trim() === '') {
            return { valido: false, mensaje: 'El teléfono es obligatorio' };
        }
        
        const telefonoLimpio = telefono.replace(/\D/g, '');
        if (telefonoLimpio.length < 7 || telefonoLimpio.length > 15) {
            return { valido: false, mensaje: 'El teléfono debe tener entre 7 y 15 dígitos' };
        }
        
        return { valido: true, mensaje: 'Teléfono válido' };
    }

    /**
     * Valida código postal (5-10 dígitos)
     */
    static validarCP(cp) {
        if (!cp || cp.trim() === '') {
            return { valido: false, mensaje: 'El código postal es obligatorio' };
        }
        
        const cpLimpio = cp.replace(/\D/g, '');
        if (cpLimpio.length < 5 || cpLimpio.length > 10) {
            return { valido: false, mensaje: 'El código postal debe tener entre 5 y 10 dígitos' };
        }
        
        return { valido: true, mensaje: 'Código postal válido' };
    }

}

if (typeof window !== 'undefined') {
    window.ValidacionModel = ValidacionModel;
}

console.log('✅ ValidacionModel cargado correctamente');