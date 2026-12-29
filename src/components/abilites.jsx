import icons_1 from "../img/icons/ability1.png"
import icons_2 from "../img/icons/ability2.png"
import icons_3 from "../img/icons/ability3.png"


function Abilites(){
    return(
        <section class="abilites">
            <div class="abilites-card">
                <img src={icons_1} alt="" class="abilites-img"/>
                 <h2 class="abilites-title">Тактическое умение</h2>
                <h3 class="abilites-sub-title">Стимулятор</h3>
                <p class="abilites-text">Увеличивает скорость 
                    движения на 30% на 6 сек, но
                    тратит здоровье при активации
                </p>
            </div>
            <div class="abilites-card">
                <img src={icons_2} alt="" class="abilites-img"/>
                <h2 class="abilites-title">Пассивное умение</h2>
                <h3 class="abilites-sub-title">Регенерация</h3>
                <p class="abilites-text">Постепенно восстанавливает
                    здоровье вне боя
                </p>
            </div>
            <div class="abilites-card">
                <img src={icons_3} alt="" class="abilites-img"/>
                <h2 class="abilites-title">Ультимейт</h2>
                <h3 class="abilites-sub-title">Батут</h3>
                <p class="abilites-text">
                    Размещает портативный батут, 
                    который подбрасывает 
                    союзников в воздух
                </p>
            </div>
        </section>
    );
}

export default Abilites