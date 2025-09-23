import Event from "./Events";

const Board = ()=>{
    return(
        <div className="Board">
            <table>
                <thead>
                    <tr>
                        <th></th>
                        <th></th>
                        <th></th>
                        <th></th>
                        <th></th>
                       
                        
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <Event event="BOTC" imgsource="src\assets\BOTC.jpg" creator="Steven Medway" buttonLink="https://bloodontheclocktower.com/buy"/>
                        <Event event="Waterfall Park" imgsource="src\assets\Waterfallpark.webp" creator="Karsten Hartwig" buttonLink="https://www.amazon.com/Waterfall-Park-Board-Game-Production/dp/B0CGT5CF6M/ref=sr_1_1?crid=2K1Y47YIE3P6E&dib=eyJ2IjoiMSJ9.D8FBnwqIjaiuX7vfwaTP-a6I-e_JbGpgd5tAQ-_FC4XbB4_7KkV_TBUDBxDvzwbBrAmZFYmMXP27d9l5sUTKhpFWIoGZ2brdNyn0w1h0vNxkLnfNN6tothf3R8cFnuk5gTlOapFO2JvBeIboiqWAn2ImV0Z2D4T0SSZVNha-h7YEIQKBOf-vq8v-1nw5S73DtIRPvowEyLkCkWocmNEHptX52HNkF3zMfwZDlTFFmQ_ySwf8rSsZO7vfbshMS3OGyyFC_eZ7lrzbPYWWPVzI9C7UG1ae1TsCW9NAQHJjfuQ.ul6IDTsmXw0FqDoxTgiZRQPhi_2jlbp-2wrINEtuzV4&dib_tag=se&keywords=waterfall+park&qid=1758640784&sprefix=waterfall+park%2Caps%2C117&sr=8-1"/>
                        <Event event="One Night WereWolf" imgsource="src\assets\ONW.webp" creator="Ted Alspach" buttonLink="https://www.amazon.com/Bezier-Games-ONUWBEZ-Ultimate-Werewolf/dp/B00HS7GG5G/ref=sr_1_1_sspa?crid=1C4EPK5LV79IO&dib=eyJ2IjoiMSJ9.rRVCFCp7tfPfUkgGJNiO9QEXUzb_0Vb9ZkbWPlXvlaRVnhTeCVfxg6W7OYsn29fFfz74jyUB3CmampXk8juMn4WATFYEdpdm2QVDT4YAm0C7JB4JVLUvHaS9mC2oksK7nMlDW-oa6dFLTGniLAPqdA2HmISGGZZkY9wCtMtWVOm5VwyBLyI45FK6D6ZFlZ5Fr-GWP45ygn1CLLaeBr3IjWJ4tjX1MHNDNDts3eyHg_75Ps4OHkFwJvkY5p-R30BvPfogXDUIwC7nGo4Ed0qQc2spyCHP2d0_87daKWYdVNw._Iv5lb589x3bHAIGoOp7PbP556OB3Qnz8b6qSQlIGEY&dib_tag=se&keywords=one+night+ultimate+werewolf&qid=1758641378&sprefix=one+night+%2Caps%2C133&sr=8-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&psc=1"/>
                        <Event event="Hot Streak" imgsource="src\assets\Hotstreak.webp" creator="Jon Perry" buttonLink="https://www.cmyk.games/products/hot-streak"/>
                        
                       
                    </tr>
                     <tr>
                        <Event event="Flip 7" imgsource="src\assets\Flip7.jpg" creator="Eric Olsen" buttonLink="https://www.amazon.com/Ultimate-Strategy-Fast-Paced-Addictive-Perfect/dp/B0DWGVM7RY/ref=sr_1_5?crid=8S2LETABOAHY&dib=eyJ2IjoiMSJ9.Md1Vk5GeHMc1BZ--vMd4oVpP-lKXvyQ6ILo09cqjKrfoSQCE9NgC2RBTM1lb_wRv6begpCFxqYPeHFN_-gytGjCt8R4P67heyMpv6YFQCDJ_lJJ2pgwAPr6JytSw59kge1IX4-JHf7Gy9s63zLNFQzUl-vN-qYSq_oSGPnqLmt8fZk2opdlXwe_5JzQCjnBupN_EjHuEp7Slg-Bb3zRZkPzFTgCj0lGo1BwZQXeMxUNZPfy65p9_nlk4LqQklNpJ-qTPY6nHVfz55haLCJMVk-GFu0PlBMDV-VFn6URome4.JDapdLyL4BHhxq42oRkTIbcnraGjsu3VIt58il_govQ&dib_tag=se&keywords=hot+streak+board+game&qid=1758642168&sprefix=hot+streak+%2Caps%2C115&sr=8-5"/>
                        <Event event="Wandering Towers" imgsource="src\assets\Wanderingtowers.webp" creator="Michael Kiesling and Wolfgang Kramer" buttonLink="https://www.amazon.com/Capstone-Games-Wandering-Towers-Trapping/dp/B0C1ZP8Y89/ref=sr_1_2?crid=3LE8LMC3UMFA4&dib=eyJ2IjoiMSJ9.hO7iv5V16zQrFh2Odjrvm4rca-3BIUhykOBXi68DO2qfy1R30Dq3uvIModnO1yLW02Y4fUTVkkLC40XMSjRg18BXhCx_HlxWwwPhzEW2q9gR_53udRYXQhtJHlGQAI3YGaoO51q2GNNASIFsf9M01DhCHJF2ewuFwzFRqJJjM83JwC07hIUds4bP6aQLfORi6MWQ4j9jw8WY9DviMk6oJqAQzzG0ZLlnNWTkZwT-qIoE5X4NX1zt4XMLDQOLuA4I5O4SP9bGv-USdJg2z-Z-uvuPPK2P0IgKlISTfaUvkKk.RyQ-KdI98axtE2LyVcLhEwqFJUg11wwAreIcoEARmBg&dib_tag=se&keywords=wizard+towers+boardgame&qid=1758642478&sprefix=wizard+towers+boardgame%2Caps%2C115&sr=8-2"/>
                        <Event event="Munchkin" imgsource="src\assets\Munchkin.jpg" creator="Steve Jackson" buttonLink="https://www.amazon.com/Steve-Jackson-Games-SJG-1483/dp/B004U7JJWE/ref=sr_1_1?crid=3HGDADUCBUVFJ&dib=eyJ2IjoiMSJ9.ExtyXfR_9f0sUikGvTC2JdtA0EbjVLlCBhUTiq9G3d-Xh_LZp5jcAaOyf9xaW46I4NVN_GEIXeDrL9sqOzrS_9sY8BJYv0Z5R58fx120FBZ3PVyXPxdZhzB6eK9mH-El7HD64LxvITA2-yJUp9ZvLDYQ2JsMh-ccsF5TAVkqsTKfdzv5mwiPQ-ZR6Abn6fIic9J9lAy2B5SNLhEs1RfEDFEtRUEbfrLlE6Z_MqapVN9wFk2coIH0J0VLXJ7_dRSuk8lzurFSKGTds0TK2taRWTCee1q88F6ZbV05zzsw_q8.a1Yn0FflnzzyR6KnZBfsiwwblGCZFCxHFIEZLsvjFUA&dib_tag=se&keywords=munchkin&qid=1758642719&sprefix=munch%2Caps%2C156&sr=8-1"/>
                        <Event event="Betrayal at House on the Hill" imgsource="src\assets\Betrayal.webp" creator="Bruce Glassco" buttonLink="https://www.amazon.com/Hasbro-Gaming-Betrayal-Cooperative-Scenarios/dp/B09H23M384/ref=sr_1_3?crid=1SZP05U0LOARD&dib=eyJ2IjoiMSJ9.-2NMcdjNj5fc4OJsP-tK_kO6evZzrE8OSOop0AcE8VoX7-P_GarKNP1GmeUiIAcpZ9GTEm1tuJocHyMgVcw7kcW2Hxv4f81LMZ9otGs6WaTAa6167LMTBADzvMoRj-m-Ww9riNqcEfkkelBH-vAGMM0cDxaEm_c3_nxBzLCJmT7SH2cienx6Z2-DPs0y_2QXzuO-A0vkaRqbv6WRnQwNHY4uM9lQRmLUfcLef0XNj4DWibo8Rf3v5XAjNEcoK8uh3ufr456Q9usCZJ9oo5jLAF6OUE2WYjaKj2v5gbeCoqA.8xO4rt3L3M5HJ_Vm0UQ5zRvbxYPDFacoj1B2xRQTJ9A&dib_tag=se&keywords=betrayal+at+house+on+the+hill&qid=1758642861&sprefix=betraya%2Caps%2C136&sr=8-3"/>
                        
                        
                        
                    </tr>
                     <tr>
                        <Event event="Exploding Kittens" imgsource="src\assets\Explodingkittens.webp" creator="Matthew Inman, Elan Lee, and Shane Small" buttonLink="https://www.amazon.com/dp/B010TQY7A8/ref=sspa_dk_detail_0?pd_rd_i=B010TQY7A8&pd_rd_w=xuIDC&content-id=amzn1.sym.7446a9d1-25fe-4460-b135-a60336bad2c9&pf_rd_p=7446a9d1-25fe-4460-b135-a60336bad2c9&pf_rd_r=VWWZY7Q052FBW5N59RAD&pd_rd_wg=w6xc4&pd_rd_r=d817c7dc-d96d-4b39-a471-37ba6948ae7d&sp_csd=d2lkZ2V0TmFtZT1zcF9kZXRhaWw&th=1"/>
                        <Event event="Coup" imgsource="src\assets\Coup.webp" creator=" Rikki Tahta" buttonLink="https://www.amazon.com/Coup-Bluffing-Players-Perfect-Friends/dp/B00GDI4HX4/ref=sr_1_1_sspa?crid=3F7MXQ8213LR2&dib=eyJ2IjoiMSJ9.NnaEa-kDxEaQjC5BrNrP2pYU_bqqBgIcI8OH1liQm1Y7XTWnSGvcDhJOMPKHOzZr29SQ_UMjh7uunYkhtu6ulXj8i2p0209gR2qSzIILGNoBjXO8VDWpaWNtKXgLvc_nhy8ej1wb0G5qC0bG72HvofC-XOlNhM3yvMcgYVQtyB_5j6BziLfJ-SIdFHXEo7YNFTrmBsZ0AyvGJZ3smO-lGmVSnWVVANcIRz8sPvVodqoh_BaNIo9vxqdloAnqjG9lzpsFUc89q-rSDCTdKXlqKug-81SwcPvzAtwrINI1Kfs.6FMXIJdaf7pS-b10HH97i5rNYvcsa3_unPKGiWOZcow&dib_tag=se&keywords=coup&qid=1758643222&s=toys-and-games&sprefix=coup%2Ctoys-and-games%2C111&sr=1-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1"/>
                        <Event event="Wavelength" imgsource="src\assets\Wavelength.webp" creator="Alex Hague, Justin Vickers, and Wolfgang Warsch" buttonLink="https://www.amazon.com/Monikers-WAV01-Wavelength/dp/B07T446163/ref=sr_1_28?crid=1T6LD7MVXFAN&dib=eyJ2IjoiMSJ9.YispI8pU9Di-r0WQ93naRLvJGAlL9wG6NNN5snjAb_H94asPCuOWqVZPtOAVsPMq3j8ScQKUvvv5KlxMCDEOfK_LR7Qwbjc8kQz_Jboi5N1d-vvfJX-1k8xjfMD1y1FNHXMXLYaY6JmlwaCKsLcUiYoKDTAKkcBYzCGzzn_FwIG-dqiKu-rNrfoi6fymE-HnCQohRATWVVRfLxj-rh1ihDOJ3uYd2g4A0juPAQlv8XWeoM_TFoJwy1LTwjL7qr-aQ1GT18-3FQGGlT1qBJEzc0MyXJsJa8rcPsqrN0w1pPw.2hT60Wkcvt1iFGHBcWllL_e7m6URUZ5NuzYbmuvz3To&dib_tag=se&keywords=boardgames&qid=1758643486&s=toys-and-games&sprefix=boardgames%2Ctoys-and-games%2C101&sr=1-28&th=1"/>
                        <Event event="Splendor" imgsource="src\assets\Splendor.webp" creator="Marc André" buttonLink="https://www.amazon.com/Asmodee-SPL01-Splendor/dp/B00IZEUFIA/ref=sr_1_3_sspa?crid=1T6LD7MVXFAN&dib=eyJ2IjoiMSJ9.YispI8pU9Di-r0WQ93naRLvJGAlL9wG6NNN5snjAb_H94asPCuOWqVZPtOAVsPMq3j8ScQKUvvv5KlxMCDEOfK_LR7Qwbjc8kQz_Jboi5N1d-vvfJX-1k8xjfMD1y1FNHXMXLYaY6JmlwaCKsLcUiYoKDTAKkcBYzCGzzn_FwIG-dqiKu-rNrfoi6fymE-HnCQohRATWVVRfLxj-rh1ihDOJ3uYd2g4A0juPAQlv8XWeoM_TFoJwy1LTwjL7qr-aQ1GT18-3FQGGlT1qBJEzc0MyXJsJa8rcPsqrN0w1pPw.2hT60Wkcvt1iFGHBcWllL_e7m6URUZ5NuzYbmuvz3To&dib_tag=se&keywords=boardgames&qid=1758643486&s=toys-and-games&sprefix=boardgames%2Ctoys-and-games%2C101&sr=1-3-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&psc=1"/>
                        
                        
                        
                    </tr>
               
                     
                     
                    
                    
                </tbody>
            </table>

        </div>
    )
}

export default Board;