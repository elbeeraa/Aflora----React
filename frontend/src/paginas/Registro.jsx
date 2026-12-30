function Registro() {
    return (
        <main className="pagina-acceso">

            <div className="contenedor-total">
                <div className="imagen-titulo">
                    <img
                        src="/assets/imgs/login/titulo.png"
                        alt="Aflora"
                    />
                </div>

                <div className="contenedor-acceso registro">

                    <div className="contenido-acceso">

                        <h1>Registro</h1>

                        <form>

                            <div className="campo">
                                <label htmlFor="nombre">
                                    Nombre
                                </label>

                                <input
                                    type="text"
                                    id="nombre"
                                    name="nombre"
                                    placeholder="Introduce tu nombre"
                                    required
                                />
                            </div>

                            <div className="campo">
                                <label htmlFor="email">
                                    Correo electrónico
                                </label>

                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Introduce tu correo"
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

                            <div className="campo">
                                <label htmlFor="confirmar-password">
                                    Confirmar contraseña
                                </label>

                                <input
                                    type="password"
                                    id="confirmar-password"
                                    name="confirmarPassword"
                                    placeholder="Repite tu contraseña"
                                    required
                                />
                            </div>

                            <button type="submit">
                                Registrarse
                            </button>

                        </form>

                        <p className="texto-acceso">
                            ¿Ya tienes cuenta?
                            <a href="/"> Inicia sesión</a>
                        </p>

                    </div>

                </div>
            </div>
        </main>
    );
}

export default Registro;