
function LogIn() {
  return (
        <main className="pagina-acceso">

            <div className="contenedor-total">

                <div className="imagen-titulo">
                    <img
                        src="/assets/imgs/login/titulo.png"
                        alt="Aflora"
                    />
                </div>

                <div className="contenedor-acceso login">

                    <div className="contenido-acceso">

                        <h1>Iniciar sesión</h1>

                        <form action={'/jardin'}>

                            <div className="campo">
                                <label htmlFor="email">
                                    Correo electrónico
                                </label>

                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Introduce tu correo"
                                    value="prueba@gmail.com"
                                    required
                                />
                            </div>

                            <div className="campo">
                                <label htmlFor="password">
                                    Contraseña
                                </label>

                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    placeholder="Introduce tu contraseña"
                                    required
                                />
                            </div>

                            <button type="submit">
                                Iniciar sesión
                            </button>

                        </form>

                        <p className="texto-acceso">
                            ¿No tienes cuenta?
                            <a href="/registro"> Regístrate</a>
                        </p>

                    </div>

                </div>

            </div>

        </main>
    );
}

export default LogIn;