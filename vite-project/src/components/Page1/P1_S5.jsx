import "../Page1/P1_S5.module.scss"
import { Photo } from "../../Photo"
import classes from "../Page1/P1_S5.module.scss"
export default function App(){
    return(
        <>
            <section className={classes.sect5}>
                <div className={classes.centrov}>
                    <div className={classes.blok}>
                        <h1>Meet our founder.</h1>
                        <p>Lucy’s story is one you really need to read; it changed an industry forever.</p>
                        <p1>READ MORE</p1>
                    </div>
                </div>
            </section>
        </>
    )
}