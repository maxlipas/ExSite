import "../Page1/P1_S4.module.scss"
import { Photo } from "../../Photo"
import classes from "../Page1/P1_S4.module.scss"
export default function App(){
    return(
        <>
            <section className={classes.sect4}>
                <div className={classes.centrov}>
                    <div className={classes.blok}>
                        <h1>WELLNESS INNOVATION AT ITS SCIENTIFIC BEST.</h1>
                        <div className={classes.ryad}>
                            <button className={classes.knopki}>SUPPLEMENT</button>
                            <button className={classes.knopki}>LASER</button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}