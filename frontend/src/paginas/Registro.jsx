
function Registro() {
  return (
    <main className="pagina-acceso">

            <div className="contenedor-registro">

                <h1>Crear cuenta</h1>

                <form>

                    <div className="campo-formulario">
                        <label htmlFor="username">Nombre de usuario</label>
                        <input
                            type="text"
                            id="username"
                            placeholder="Introduce tu nombre"
                            required
                        />
                    </div>

                    <div className="campo-formulario">
                        <label htmlFor="email">Correo electrónico</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Introduce tu correo"
                            required
                        />
                    </div>

                    <div className="campo-formulario">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Introduce tu contraseña"
                            required
                        />
                    </div>

                    <div className="campo-formulario">
                        <label htmlFor="confirmPassword">Confirmar contraseña</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            placeholder="Repite tu contraseña"
                            required
                        />
                    </div>

                    <button type="submit">
                        Registrarse
                    </button>

                </form>

                <p>
                    ¿Ya tienes cuenta?
                    <a href="/"> Inicia sesión</a>
                </p>

            </div>

        </main>
  )
}

export default Registro