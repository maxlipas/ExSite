import "../Page1/P1_S1.module.scss"
import { Photo } from "../../Photo"
import classes from "../Page1/P1_S1.module.scss"
export default function App(){
    return(
        <>
            <section className={classes.sect1}>
                <div className={classes.centrov}>
                    <h1>THE FUTURE OF WELLNESS.</h1>
                    <p>The perfect balance of science, nature and technology. Prepare to look and feel your absolute best.</p>
                    <div className={classes.ryad}>
                        <button className={classes.knopki}>SUPPLEMENT</button>
                        <button className={classes.knopki}>LASER</button>
                    </div>
                </div>
            </section>
        </>
    )
}