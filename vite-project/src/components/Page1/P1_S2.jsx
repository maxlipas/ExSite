import "../Page1/P1_S2.module.scss"
import { Photo } from "../../Photo"
import classes from "../Page1/P1_S2.module.scss"
export default function App(){
    return(
        <>
            <section className={classes.sect2}>
                <div className={classes.centrov}>
                    <div className={classes.kartochka1}>
                        <div className={classes.text}>
                            <h1>Supplement.</h1>
                            <p>Nine powerful ingredients.</p>
                            <p>One ultimate formula.</p>
                            <div className={classes.knopki}>
                                <p>DISCOVER</p>
                                <p>BUY</p>
                            </div>
                        </div>
                    </div>
                    <div className={classes.kartochka2}>
                        <div className={classes.text}>
                            <h1>Laser.</h1>
                            <p>Ultimate skin regeneration.</p>
                            <p>A new dawn for beauty.</p>
                            <div className={classes.knopki}>
                                <p>DISCOVER</p>
                                <p>BUY</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}