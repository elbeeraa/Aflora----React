
function LogIn() {
  return (
    <main className="pagina-acceso">
            <div className="contenedor-login">
                <h1>Iniciar sesión</h1>
                <form>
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
                    <button type="submit">
                        Iniciar sesión
                    </button>
                </form>
                <p>
                    ¿No tienes cuenta? 
                    <a href="/registro"> Regístrate</a>
                </p>

            </div>

        </main>
  )
}

export default LogIn