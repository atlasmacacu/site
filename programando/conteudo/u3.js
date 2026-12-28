/* Unidade 3 · Jogo 2: Onde fica? — mapas em SVG, cliques, sorteio, tempo e ranking */
window.CURSO = window.CURSO || { unidades: [] };
{
/* ---------- dados: mapa simplificado das 61 localidades e dicas do jogo do Atlas ---------- */
const MAPA_JS = "/* Mapa das 61 localidades de Cachoeiras de Macacu (simplificado para o curso).\n   Fonte: CIGEO/SEPLAGH, Prefeitura de Cachoeiras de Macacu (Lei nº 2.428/2019). */\nconst MAPA = {\"largura\":1000,\"altura\":978,\"localidades\":[{\"id\":1,\"nome\":\"Agrobrasil\",\"d\":\"M520,796L519,787L514,785L513,779L510,778L507,779L503,791L496,786L494,793L485,794L476,791L467,794L466,799L461,799L446,790L415,804L410,801L402,804L391,817L385,817L381,812L475,942L499,932L500,928L497,928L495,921L500,917L500,914L493,899L498,894L507,872L515,871L523,861L520,853L508,852L500,846L504,842L508,844L513,838L524,833L528,825L530,826L540,818L535,808L528,807L520,796Z\"},\n{\"id\":2,\"nome\":\"Anil\",\"d\":\"M224,453L226,436L233,426L228,411L207,407L200,398L194,397L188,386L178,379L173,378L156,363L146,359L143,354L136,352L129,342L125,325L121,322L104,313L95,317L92,321L94,334L93,346L89,353L91,363L89,366L105,381L122,385L126,389L124,403L131,420L146,422L163,434L188,434L191,435L198,461L224,453Z\"},\n{\"id\":3,\"nome\":\"Areal\",\"d\":\"M272,192L248,192L241,187L209,203L214,204L210,214L214,227L223,238L227,239L240,247L245,258L254,259L257,279L273,286L279,297L280,303L277,305L257,303L244,313L226,315L246,323L254,335L268,337L287,353L282,364L293,373L289,382L295,389L299,387L308,391L319,371L331,372L340,367L345,370L349,368L342,355L351,353L356,336L361,333L356,328L357,316L349,311L342,292L337,290L330,282L336,273L336,262L333,260L334,243L327,240L314,241L303,235L292,220L275,205L272,192Z\"},\n{\"id\":4,\"nome\":\"Areia Branca\",\"d\":\"M559,517L550,518L545,510L535,519L528,518L519,511L509,519L506,533L516,551L509,569L510,576L507,582L503,582L500,591L495,593L496,598L493,602L511,612L513,618L509,638L514,642L519,652L527,656L540,634L570,632L605,607L608,602L607,571L590,571L587,568L585,560L591,551L586,547L585,539L579,531L562,525L559,517Z\"},\n{\"id\":5,\"nome\":\"Belém de Tauá\",\"d\":\"M463,608L452,606L450,592L452,587L441,577L439,581L431,578L427,588L416,604L408,604L405,599L395,604L409,624L419,621L414,629L417,637L414,643L409,662L402,667L401,672L397,671L389,674L384,690L379,693L384,695L396,709L406,699L415,697L425,689L436,669L451,669L465,649L471,628L460,623L456,615L463,608Z\"},\n{\"id\":6,\"nome\":\"Bengala\",\"d\":\"M744,502L736,506L722,506L716,509L702,510L697,508L681,514L670,501L656,520L654,529L629,557L634,573L645,579L643,586L659,595L667,591L678,595L682,592L704,594L716,586L727,585L730,593L736,597L748,595L751,591L758,589L770,590L774,597L791,582L793,575L809,586L812,594L825,588L829,592L839,594L846,601L855,604L863,614L869,609L840,542L838,546L834,547L828,544L825,537L801,537L789,524L776,519L774,515L768,512L762,513L761,509L754,509L750,504L744,502Z\"},\n{\"id\":7,\"nome\":\"Bertholdo Duarte\",\"d\":\"M787,628L797,617L794,611L808,605L812,594L809,586L793,575L791,582L774,597L770,590L758,589L736,597L730,593L727,585L718,586L704,594L682,592L678,595L684,603L689,610L658,632L666,641L673,638L682,645L700,648L705,661L714,653L728,647L739,649L767,638L781,640L787,628Z\"},\n{\"id\":8,\"nome\":\"Boa Sorte\",\"d\":\"M394,440L397,446L404,448L412,458L421,453L428,440L440,432L440,426L447,421L447,414L450,411L473,406L478,391L476,387L477,378L466,380L462,375L455,367L454,374L451,378L441,380L438,389L429,381L429,376L423,379L422,388L413,391L412,402L403,403L403,408L395,417L403,430L395,434L394,440Z\"},\n{\"id\":9,\"nome\":\"Boca do Mato\",\"d\":\"M920,257L923,258L930,250L937,249L942,241L917,230L894,213L890,207L874,194L866,195L865,187L848,182L838,175L860,155L859,143L864,128L856,113L842,119L836,114L829,113L827,109L819,104L818,107L807,116L785,124L783,131L771,132L766,137L744,136L742,142L723,144L733,166L731,179L737,198L750,204L750,212L757,213L762,223L764,238L774,245L785,237L792,237L796,230L811,217L818,221L833,223L847,220L856,225L860,232L866,234L881,251L916,253L920,257Z\"},\n{\"id\":10,\"nome\":\"Bom Jardim\",\"d\":\"M795,422L788,418L756,417L752,425L740,427L735,432L726,430L722,435L712,438L709,444L686,446L679,451L678,457L671,457L672,460L682,463L678,465L685,469L682,477L677,480L676,489L670,494L670,501L681,514L697,508L702,510L716,509L722,506L736,506L744,502L745,487L754,482L757,484L765,474L771,466L773,451L783,443L790,441L795,422Z\"},\n{\"id\":11,\"nome\":\"Castália\",\"d\":\"M774,245L764,238L762,223L757,213L750,212L750,204L737,198L731,179L733,166L729,154L723,144L715,145L713,143L713,136L706,136L711,125L710,122L691,116L675,128L659,126L645,135L634,139L634,148L627,162L629,172L636,177L643,197L641,205L654,210L653,217L667,217L680,227L684,234L694,238L698,245L714,252L719,259L739,269L752,262L753,256L756,259L774,245Z\"},\n{\"id\":12,\"nome\":\"Cavada\",\"d\":\"M705,661L700,648L682,645L673,638L666,641L658,632L655,633L646,628L629,626L620,629L612,627L599,632L579,634L561,643L549,652L567,654L573,661L583,665L586,670L595,674L609,685L612,681L619,679L640,682L659,680L661,686L665,680L670,685L673,681L685,679L692,665L705,661Z\"},\n{\"id\":13,\"nome\":\"Derribada\",\"d\":\"M528,825L524,833L513,838L508,844L504,842L500,846L508,852L520,853L523,861L515,871L507,872L498,894L493,899L500,914L500,917L495,921L497,928L503,927L506,921L522,915L542,915L553,910L557,901L561,896L573,896L580,883L586,878L598,878L593,871L601,861L613,860L611,857L618,853L616,845L614,842L604,840L587,842L574,835L573,831L565,828L552,829L547,827L539,833L528,825Z\"},\n{\"id\":14,\"nome\":\"Duas Barras\",\"d\":\"M515,385L508,370L516,356L515,351L511,347L516,338L513,336L519,324L516,318L500,314L503,299L493,294L487,297L486,304L477,308L475,314L465,316L460,321L448,327L449,337L453,341L444,350L444,360L455,359L455,367L466,380L476,377L476,387L478,391L485,390L491,380L500,379L515,385Z\"},\n{\"id\":15,\"nome\":\"Estreito\",\"d\":\"M272,192L275,205L292,220L303,235L314,241L327,240L334,243L333,260L336,262L336,273L366,268L375,270L384,255L378,238L373,231L378,215L377,203L364,190L344,178L331,179L315,171L300,174L288,173L285,181L272,192Z\"},\n{\"id\":16,\"nome\":\"Faraó de Baixo\",\"d\":\"M785,443L773,451L771,466L757,484L754,482L745,487L744,502L750,504L754,509L761,509L762,513L768,512L774,515L776,519L789,524L801,537L825,537L828,544L834,547L838,546L841,541L851,541L858,527L865,523L870,506L850,498L821,493L806,482L797,482L797,476L786,451L785,443Z\"},\n{\"id\":17,\"nome\":\"Faraó de Cima\",\"d\":\"M867,503L880,495L877,491L883,479L883,471L904,436L901,427L903,414L910,409L914,401L906,401L900,395L893,393L878,396L860,393L858,395L844,392L840,403L832,407L823,405L800,414L796,420L790,441L785,443L786,451L797,476L797,482L806,482L821,493L867,503Z\"},\n{\"id\":18,\"nome\":\"Funchal\",\"d\":\"M522,512L528,518L535,519L544,510L550,518L559,517L566,511L570,502L563,502L557,489L551,484L552,481L557,477L575,479L582,475L583,469L590,469L591,462L601,461L610,442L613,419L607,417L590,420L586,417L578,425L567,427L562,424L562,416L558,414L555,419L545,422L544,420L554,413L558,407L550,399L551,394L537,390L528,398L514,390L515,385L500,379L491,380L485,390L478,391L471,408L450,411L447,414L447,421L440,426L440,432L428,440L421,453L401,464L405,473L411,477L403,485L404,492L409,488L414,489L427,511L425,517L428,522L411,546L410,554L434,530L471,520L492,508L492,511L505,514L509,519L519,511L522,512Z\"},\n{\"id\":19,\"nome\":\"Gleba Colégio\",\"d\":\"M504,747L500,741L493,738L483,719L467,711L455,708L437,715L361,775L351,793L344,799L334,802L348,811L368,799L384,816L391,817L402,804L410,801L415,804L427,796L447,790L461,799L466,799L467,794L476,791L485,794L494,793L496,786L505,791L507,779L510,778L513,779L514,785L519,787L520,795L526,793L526,784L531,773L530,766L516,767L504,747Z\"},\n{\"id\":20,\"nome\":\"Gleba Ribeira\",\"d\":\"M527,656L519,652L514,642L509,638L511,622L508,632L488,638L488,645L498,652L497,657L486,662L479,660L476,666L467,669L456,671L444,668L436,669L425,689L415,697L406,699L396,709L395,718L402,725L402,729L406,736L404,742L465,691L493,687L521,665L527,656Z\"},\n{\"id\":21,\"nome\":\"Granada\",\"d\":\"M560,713L546,713L536,699L529,694L528,689L523,687L494,714L497,716L494,720L502,728L508,740L509,742L504,747L516,767L530,766L545,759L547,771L566,780L581,781L593,775L602,774L611,765L616,767L611,761L612,760L604,744L606,736L614,729L617,721L609,716L609,712L602,704L588,703L584,709L565,710L560,713Z\"},\n{\"id\":22,\"nome\":\"Guapiaçu\",\"d\":\"M554,39L548,39L542,35L530,37L524,34L506,41L493,50L496,75L479,84L469,82L464,84L454,95L443,93L435,96L425,113L417,113L406,103L391,106L384,99L375,96L367,97L363,91L358,89L352,94L333,98L336,106L336,121L306,128L303,133L313,137L314,150L318,152L320,158L315,171L331,179L344,178L351,182L364,190L377,203L378,215L373,223L373,234L380,241L383,254L394,262L392,266L387,282L393,296L396,295L402,308L413,306L419,317L409,330L391,362L430,349L444,360L444,350L453,341L447,329L450,324L460,321L468,313L475,314L477,308L486,304L487,297L493,294L503,299L509,292L519,289L521,285L507,273L501,259L493,257L489,250L494,245L493,238L504,236L508,226L504,222L504,212L499,205L506,190L503,182L508,172L505,152L527,112L528,100L523,89L523,76L554,39Z\"},\n{\"id\":23,\"nome\":\"Imbira\",\"d\":\"M94,318L92,314L85,314L83,311L74,306L56,310L43,296L36,310L31,348L34,365L49,379L54,393L60,397L61,406L66,408L71,423L83,433L90,432L96,436L101,435L104,437L101,439L104,442L111,438L115,444L118,453L116,461L119,464L109,471L110,473L103,473L103,477L97,480L92,480L92,485L98,489L98,493L100,494L101,492L106,496L105,499L109,500L107,514L111,525L111,534L117,537L122,547L132,543L137,528L147,521L156,508L167,510L174,504L183,503L193,491L182,481L182,478L187,475L189,468L194,468L198,461L191,435L163,434L146,422L131,420L124,403L126,389L122,385L105,381L89,366L91,363L89,353L93,346L92,321L94,318Z\"},\n{\"id\":24,\"nome\":\"Ipiranga\",\"d\":\"M530,766L531,773L526,784L527,790L521,796L528,807L535,808L540,814L540,818L536,823L528,825L533,830L539,833L547,827L552,829L565,828L573,831L574,835L587,842L593,840L614,842L618,838L613,833L611,824L614,822L624,821L629,815L658,816L665,807L659,798L646,790L630,788L625,785L622,777L614,774L593,775L587,779L572,782L559,776L554,777L547,771L545,759L530,766ZM611,816L611,817L611,816Z\"},\n{\"id\":25,\"nome\":\"Itaperiti\",\"d\":\"M680,294L658,277L643,273L636,279L632,288L625,293L613,309L604,314L605,318L600,320L597,334L590,343L581,347L565,370L555,372L556,377L553,378L552,384L557,388L550,397L558,407L554,413L544,420L550,421L560,415L562,416L562,424L567,427L578,425L586,417L590,420L607,417L613,419L636,413L637,404L626,385L634,376L640,374L642,363L652,355L651,345L656,333L653,325L660,311L672,297L680,294Z\"},\n{\"id\":26,\"nome\":\"Jaguari\",\"d\":\"M661,686L659,680L640,682L619,679L612,681L609,685L567,654L549,652L523,687L528,689L529,694L536,699L542,708L550,715L565,710L581,710L588,703L602,704L609,712L609,716L615,720L629,721L642,715L643,711L640,707L643,703L657,700L658,692L661,686Z\"},\n{\"id\":27,\"nome\":\"Japuíba\",\"d\":\"M634,626L638,624L636,611L642,598L635,590L643,586L645,579L639,574L632,572L615,574L608,582L608,602L605,607L570,632L540,634L521,665L534,673L552,650L579,634L599,632L612,627L620,629L634,626Z\"},\n{\"id\":28,\"nome\":\"João Paulo\",\"d\":\"M643,273L635,254L640,245L640,231L652,218L654,212L641,205L615,219L608,227L609,235L605,243L587,257L578,264L555,272L555,280L564,294L577,291L589,299L605,288L615,286L621,285L631,289L636,279L643,273Z\"},\n{\"id\":29,\"nome\":\"Lagoinha\",\"d\":\"M226,315L244,313L257,303L277,305L280,303L279,297L273,286L257,279L254,259L245,258L240,247L227,239L223,238L214,227L203,230L197,228L183,236L180,235L167,244L165,248L169,252L167,254L168,258L152,273L161,283L154,292L162,305L172,308L200,304L220,308L226,315Z\"},\n{\"id\":30,\"nome\":\"Maraporã\",\"d\":\"M405,599L406,588L403,586L385,588L381,584L369,588L362,588L342,580L337,585L330,583L328,578L319,581L314,589L303,595L301,600L304,602L309,616L305,617L306,621L313,618L326,619L331,624L332,634L328,638L329,641L318,655L321,665L331,667L336,659L339,660L346,649L350,652L357,651L368,659L377,651L377,644L385,630L382,612L392,610L394,605L405,599Z\"},\n{\"id\":31,\"nome\":\"Marubaí\",\"d\":\"M360,776L355,780L348,775L330,778L328,776L331,767L343,766L339,762L341,755L350,744L346,740L348,731L342,730L335,725L327,731L313,731L300,721L287,725L284,746L288,756L288,773L256,808L279,811L338,801L351,793L360,776Z\"},\n{\"id\":32,\"nome\":\"Matumbo\",\"d\":\"M390,362L419,317L417,311L413,306L402,308L396,295L393,296L387,282L394,262L393,260L384,255L375,270L366,268L355,271L336,273L330,282L337,290L342,292L349,311L357,316L356,328L361,333L368,331L373,333L375,342L380,345L381,350L387,354L387,359L388,363L390,362Z\"},\n{\"id\":33,\"nome\":\"Meio da Serra\",\"d\":\"M942,241L943,232L950,232L955,223L959,222L957,214L960,209L957,201L962,195L957,189L952,188L955,178L961,170L954,166L954,161L957,154L957,146L963,139L961,137L972,119L964,105L969,97L955,95L956,91L963,84L958,78L959,71L954,70L947,58L942,57L946,50L937,45L916,45L898,40L888,34L879,38L869,55L864,59L861,68L870,76L872,96L878,104L874,114L884,116L895,124L899,135L892,145L855,160L838,175L848,182L865,187L866,195L874,194L890,207L894,213L917,230L942,241Z\"},\n{\"id\":34,\"nome\":\"Morro do Céu\",\"d\":\"M675,414L670,405L672,400L658,385L653,385L649,374L645,373L634,376L626,385L637,404L636,413L612,421L610,436L613,442L623,449L625,457L634,459L646,454L656,463L668,440L675,414Z\"},\n{\"id\":35,\"nome\":\"Morro Frio\",\"d\":\"M388,363L387,354L375,342L373,333L368,331L356,336L353,350L346,356L342,355L349,370L342,376L347,385L347,402L364,398L388,363Z\"},\n{\"id\":36,\"nome\":\"Nova Ribeira\",\"d\":\"M396,709L384,695L379,693L384,690L389,674L397,671L401,672L402,667L409,662L412,648L417,637L414,629L419,621L409,624L395,604L392,610L382,612L385,630L374,655L368,659L357,651L350,652L346,649L339,660L336,659L329,671L323,674L326,679L313,697L312,707L306,715L299,717L292,724L300,721L313,731L327,731L335,725L348,731L346,740L350,745L343,751L339,762L343,766L331,767L328,776L330,778L348,775L355,780L404,742L406,736L402,729L402,725L395,718L396,709Z\"},\n{\"id\":37,\"nome\":\"Papucaia\",\"d\":\"M534,673L521,665L493,687L467,690L437,715L455,708L483,719L493,738L500,741L506,747L508,740L502,728L494,720L497,716L494,714L522,688L534,673Z\"},\n{\"id\":38,\"nome\":\"Papucainha\",\"d\":\"M778,640L767,638L739,649L728,647L714,653L699,664L692,665L685,679L673,681L670,685L665,680L658,692L657,700L669,718L685,719L682,725L681,731L685,737L697,730L711,727L715,723L725,722L729,726L744,722L745,711L748,709L757,714L784,708L780,694L783,681L791,676L784,671L785,660L781,650L783,645L781,640L778,640Z\"},\n{\"id\":39,\"nome\":\"Patis\",\"d\":\"M749,822L754,824L750,827L753,837L764,842L766,849L782,861L790,854L797,853L800,845L814,841L818,829L838,818L844,807L854,800L858,800L865,788L880,781L884,774L892,774L905,769L911,770L919,776L926,767L937,762L870,609L863,614L855,604L846,601L839,594L829,592L827,589L812,594L808,605L795,609L797,617L783,635L781,650L785,660L784,671L791,676L783,681L780,694L784,708L780,715L761,728L748,754L742,755L743,759L747,758L759,764L754,774L756,776L750,783L749,802L746,803L751,810L749,822Z\"},\n{\"id\":40,\"nome\":\"Pedreira\",\"d\":\"M771,419L768,408L754,390L747,387L737,391L722,389L714,377L701,374L703,380L701,390L695,388L675,414L671,419L672,425L660,456L678,457L679,451L686,446L709,444L712,438L722,435L726,430L735,432L740,427L752,425L756,417L764,416L771,419Z\"},\n{\"id\":41,\"nome\":\"Pena\",\"d\":\"M819,104L827,109L829,113L836,114L842,119L856,113L864,128L859,143L860,155L858,159L884,148L894,143L899,132L895,124L884,116L874,114L878,104L872,96L869,74L861,68L825,85L819,104Z\"},\n{\"id\":42,\"nome\":\"Porto Taboado\",\"d\":\"M603,571L607,571L608,582L615,574L634,573L629,557L631,554L654,529L656,520L670,501L670,494L676,489L677,480L682,477L685,469L678,465L682,463L672,460L671,457L660,456L656,463L645,453L640,456L626,475L620,477L607,507L586,501L584,497L576,497L570,502L566,511L559,517L562,525L579,531L585,539L586,547L591,551L585,560L587,568L590,571L603,571Z\"},\n{\"id\":43,\"nome\":\"Quizanga\",\"d\":\"M263,493L258,466L251,455L247,453L227,455L223,453L222,455L198,461L194,468L189,468L182,481L193,491L180,505L172,505L167,510L156,508L147,521L137,528L132,543L122,547L125,562L149,578L152,587L162,593L176,616L176,627L214,614L241,582L253,574L263,493Z\"},\n{\"id\":44,\"nome\":\"Rabelo\",\"d\":\"M495,593L500,591L503,582L507,582L510,576L509,569L516,551L506,533L510,521L505,514L492,511L492,508L472,520L434,530L433,532L443,541L447,542L450,550L441,577L452,587L450,592L452,606L484,607L495,593Z\"},\n{\"id\":45,\"nome\":\"Raiz da Serra\",\"d\":\"M658,632L676,622L689,609L678,595L667,591L659,595L656,593L643,586L635,590L642,598L636,611L638,624L634,626L658,632Z\"},\n{\"id\":46,\"nome\":\"Rio do Mato\",\"d\":\"M305,617L287,619L272,624L272,634L248,628L242,637L241,645L248,649L251,656L253,672L238,671L240,681L235,689L232,707L240,719L238,724L239,731L251,760L249,766L250,770L275,769L287,774L288,756L284,746L287,725L292,724L295,718L306,715L312,707L313,697L326,679L323,674L329,671L331,667L321,665L318,655L329,643L331,625L326,619L313,618L306,621L305,617Z\"},\n{\"id\":47,\"nome\":\"Santa Fé\",\"d\":\"M914,401L921,394L932,392L935,387L931,375L941,354L941,341L966,339L966,330L974,312L972,303L968,298L942,284L931,291L918,306L912,309L910,317L903,326L888,331L882,330L878,335L868,337L856,333L851,328L830,326L813,339L806,337L799,341L787,366L785,375L778,371L777,373L784,383L802,393L800,398L794,399L801,409L800,414L823,405L832,407L840,403L844,392L878,396L893,393L900,395L906,401L914,401Z\"},\n{\"id\":48,\"nome\":\"Santa Maria\",\"d\":\"M515,385L514,390L528,398L537,390L551,394L554,392L557,388L552,384L553,378L556,377L555,372L565,370L581,347L590,343L596,336L599,322L605,318L604,314L613,309L625,293L631,289L621,285L615,286L595,295L589,299L577,291L564,294L553,276L541,282L528,281L521,285L519,289L512,290L505,295L500,305L500,314L516,318L519,324L513,336L516,338L511,347L515,351L516,356L508,370L515,385Z\"},\n{\"id\":49,\"nome\":\"Santo Amaro\",\"d\":\"M494,245L502,238L517,243L525,240L535,230L543,233L554,229L558,227L558,221L563,214L570,215L583,200L593,195L600,195L629,172L627,162L634,148L635,136L628,135L626,128L619,126L611,126L602,113L596,113L596,104L590,102L588,98L577,100L575,92L570,94L567,95L570,88L566,82L574,60L565,49L555,46L554,39L523,76L523,89L528,100L527,112L505,152L508,172L503,182L506,190L499,205L504,212L504,222L508,226L504,236L493,238L494,245Z\"},\n{\"id\":50,\"nome\":\"São Joaquim\",\"d\":\"M935,289L934,286L922,291L918,287L919,269L910,267L913,261L920,257L919,254L881,251L866,234L860,232L856,225L847,220L832,222L816,240L805,244L790,256L791,265L785,275L785,287L779,298L791,310L799,323L816,329L821,334L830,326L851,328L856,333L868,337L878,335L882,330L888,331L903,326L910,317L912,309L918,306L935,289Z\"},\n{\"id\":51,\"nome\":\"São José da Boa Morte\",\"d\":\"M256,611L229,609L223,605L214,614L167,630L151,640L131,657L120,683L71,708L62,757L81,774L90,810L77,848L71,856L77,856L118,841L140,829L165,823L179,823L201,817L227,804L256,808L260,806L286,774L275,769L250,770L249,766L251,760L239,731L238,721L240,719L232,707L235,689L240,681L238,671L253,672L251,656L248,649L241,645L242,637L248,628L272,634L272,624L288,620L273,607L256,611Z\"},\n{\"id\":52,\"nome\":\"São Miguel\",\"d\":\"M553,276L559,268L586,260L601,244L605,243L609,235L608,227L615,219L641,205L643,199L639,187L636,177L629,172L600,195L593,195L583,200L570,215L563,214L558,221L558,227L554,229L543,233L535,230L525,240L517,243L508,239L498,240L489,250L493,257L501,259L507,273L521,285L533,280L541,282L553,276Z\"},\n{\"id\":53,\"nome\":\"Sebastiana\",\"d\":\"M455,367L455,359L443,360L430,349L420,351L390,361L364,398L347,402L352,408L361,407L372,427L389,438L394,440L395,434L403,430L395,417L403,408L403,403L412,402L413,391L422,388L423,379L429,376L429,381L438,389L441,380L451,378L454,374L455,367Z\"},\n{\"id\":54,\"nome\":\"Sede\",\"d\":\"M725,296L715,284L701,283L672,297L665,303L653,325L656,333L651,345L652,355L642,363L640,374L649,374L652,384L658,385L672,400L670,405L675,414L695,388L701,390L703,380L701,374L714,377L722,389L737,391L747,387L754,390L768,408L771,419L788,418L795,422L801,409L794,399L800,398L802,393L784,383L777,371L785,375L787,366L799,341L806,337L813,339L821,334L816,329L799,323L791,310L779,298L773,300L755,301L742,296L739,291L732,291L725,299L725,296Z\"},\n{\"id\":55,\"nome\":\"Serra Queimada\",\"d\":\"M154,292L148,289L139,290L126,303L113,307L113,317L125,325L129,342L136,352L143,354L146,359L156,363L173,378L178,379L188,386L194,397L200,398L207,407L228,411L233,426L226,436L224,453L237,455L247,453L251,455L258,466L263,493L270,487L285,441L332,406L347,402L347,385L342,376L349,368L345,370L340,367L331,372L319,371L308,391L299,387L295,389L289,382L293,373L282,364L287,353L268,337L254,335L246,323L226,316L220,308L194,303L172,308L162,305L154,292Z\"},\n{\"id\":56,\"nome\":\"Setenta\",\"d\":\"M640,456L634,459L625,457L623,449L613,442L612,438L601,461L591,462L590,469L583,469L582,475L575,479L557,477L552,481L551,484L557,489L563,502L567,503L576,497L584,497L586,501L607,507L620,477L626,475L640,456Z\"},\n{\"id\":57,\"nome\":\"Soarinho\",\"d\":\"M668,715L657,700L643,703L640,707L643,711L641,716L629,721L617,721L614,729L606,736L604,744L612,760L611,761L616,766L611,765L602,774L622,777L625,785L640,791L646,790L659,798L665,807L670,808L676,805L689,825L705,819L712,823L726,820L731,827L743,817L746,823L749,822L749,815L751,810L746,803L749,802L750,783L756,776L754,774L759,764L747,758L743,759L742,755L748,754L761,728L780,715L784,708L757,714L748,709L745,711L744,722L729,726L725,722L715,723L711,727L697,730L685,737L681,731L685,719L669,718L668,715Z\"},\n{\"id\":58,\"nome\":\"Tocas\",\"d\":\"M725,296L739,269L719,259L714,252L698,245L694,238L684,234L680,227L667,217L653,217L646,225L640,231L640,245L635,254L643,273L658,277L671,285L678,294L704,283L715,284L725,296Z\"},\n{\"id\":59,\"nome\":\"Três Manilhas\",\"d\":\"M511,622L511,612L493,602L496,598L495,593L484,607L463,608L458,611L457,620L471,628L465,649L459,659L451,669L456,671L473,668L479,660L486,662L497,657L498,652L488,645L488,638L508,632L511,622Z\"},\n{\"id\":60,\"nome\":\"Valério\",\"d\":\"M832,222L809,218L796,230L792,237L782,238L756,259L753,256L752,262L738,270L723,298L725,299L734,291L739,291L742,296L755,301L773,300L780,297L785,287L785,275L791,265L790,256L807,242L816,240L832,222Z\"},\n{\"id\":61,\"nome\":\"Vecchi\",\"d\":\"M433,532L410,554L411,546L428,522L425,517L427,510L415,490L409,488L404,492L403,485L411,477L405,473L401,464L412,458L411,455L404,448L397,446L396,442L372,427L361,407L352,408L347,402L332,406L281,446L270,487L263,495L254,569L253,574L241,582L223,605L229,609L254,611L273,607L288,619L309,616L301,597L308,591L314,589L319,581L328,578L330,583L337,585L342,580L362,588L369,588L381,584L385,588L403,586L406,588L405,599L412,606L419,602L431,578L439,581L447,562L449,546L433,532Z\"}],\"rios\":[{\"nome\":\"Rio São João\",\"d\":\"M778,856L775,842L775,814L781,803L781,797L788,792L786,779L791,774L797,773L801,768L805,767L811,762L809,755L812,755L813,750L818,750L823,745L822,739L825,736L828,739L830,736L829,730L841,722L846,722L848,714L850,714L853,709L852,706L861,695L880,684L881,677L885,672L896,667\"},\n{\"nome\":\"Rio Guapiaçu\",\"d\":\"M82,781L90,811L76,851L71,856M447,96L442,100L453,116L456,134L454,141L457,147L458,157L452,171L444,177L445,182L437,185L432,192L428,211L416,223L413,233L422,253L430,253L441,249L448,254L446,261L437,267L437,271L441,272L443,278L447,280L445,284L449,289L445,294L444,303L437,304L416,319L402,345L364,398L332,406L282,444L270,487L263,495L253,574L241,582L215,614L167,630L151,640L131,656L120,683L71,708L62,757L80,774L82,781\"},\n{\"nome\":\"Rio Macacu\",\"d\":\"M961,100L945,112L923,120L918,131L899,139L892,145L855,160L844,172L832,177L824,188L818,191L810,190L807,203L791,209L783,208L779,212L779,221L773,224L774,229L769,230L771,235L758,240L757,245L747,245L752,261L757,267L750,280L741,282L740,290L732,291L726,299L721,298L719,311L708,319L704,325L717,339L709,344L703,357L706,363L712,363L717,375L700,374L703,380L702,389L695,388L672,418L670,435L657,461L633,487L630,498L608,521L615,544L606,561L609,596L605,607L570,632L540,634L521,665L493,687L466,691L398,748L360,776L351,793L344,799L279,811L227,804L201,817L179,823L165,823L140,829L118,841L71,856\"}]};\n";
const DICAS_JS = "/* Dicas do jogo Onde fica? (fonte: Atlas Macacu, 2022, e livro didático municipal). */\nconst DICAS = {\n  \"Agrobrasil\": \"Fui um assentamento da reforma agrária e, depois, meus lotes viraram chácaras. Fico no extremo sul, no limite com Itaboraí, Tanguá e Rio Bonito.\",\n  \"Anil\": \"Fico no oeste do município, no limite com Teresópolis. Tenho um poço com o meu nome, que é também o nome de uma cor.\",\n  \"Areal\": \"A Cachoeira do Messias, que aparece nas fotos do Atlas, fica aqui. Faço limite com Teresópolis.\",\n  \"Areia Branca\": \"Já recebi o lixão do município. Fico entre Japuíba e Funchal, numa área onde a cidade ainda pode crescer.\",\n  \"Belém de Tauá\": \"Tenho o nome de uma cidade bíblica. Faço limite com Maraporã, Nova Ribeira e Três Manilhas.\",\n  \"Bengala\": \"O centro de triagem da coleta seletiva do município fica aqui, perto de Japuíba.\",\n  \"Bertholdo Duarte\": \"Tenho um balneário no rio Branco. Fico a leste de Japuíba, entre Bengala e Papucainha.\",\n  \"Boa Sorte\": \"Meu nome é o que se deseja para quem vai fazer uma prova! Fico entre Funchal, Duas Barras e Vecchi.\",\n  \"Boca do Mato\": \"A Cachoeira Sete Quedas e o caminho para a sede do Parque Estadual dos Três Picos ficam aqui.\",\n  \"Bom Jardim\": \"Tenho piscinas naturais e uma pista de motocross. Fico entre a Sede e Bengala.\",\n  \"Castália\": \"A RJ-116 me atravessa a caminho de Nova Friburgo e tenho uma praça com um lago \\\"encantado\\\".\",\n  \"Cavada\": \"Tenho uma rampa de voo livre. Fico logo ao sul de Japuíba.\",\n  \"Derribada\": \"Fico no extremo sul, no limite com Rio Bonito, ao lado de Agrobrasil.\",\n  \"Duas Barras\": \"Tenho o mesmo nome de um município da região serrana. Fico entre o Guapiaçu e Funchal.\",\n  \"Estreito\": \"Fico no noroeste, no limite com Teresópolis, entre o Guapiaçu e Areal.\",\n  \"Faraó de Baixo\": \"Tenho um balneário no rio Batatal de Baixo e faço limite com Silva Jardim. Minha \\\"irmã\\\" fica mais para cima.\",\n  \"Faraó de Cima\": \"Em 2022, uma corrida de lama e pedras desceu pelo Rio Xixá, aqui. Faço limite com Silva Jardim.\",\n  \"Funchal\": \"Em 1961, recebi imigrantes vindos direto do Japão. Tenho uma escola rural polo.\",\n  \"Gleba Colégio\": \"Faço parte do núcleo de Papucaia e fico no limite com Itaboraí. Uma fazenda da colônia agrícola de 1951 tinha o meu nome.\",\n  \"Gleba Ribeira\": \"Uma rocha muito antiga, que já foi lava de ilhas vulcânicas, tem o meu nome. Fico entre Japuíba e Papucaia.\",\n  \"Granada\": \"Uma das fazendas da Colônia Agrícola de Papucaia tinha o meu nome. Fico entre Papucaia e o Soarinho.\",\n  \"Guapiaçu\": \"Tenho o nome de um dos dois rios mais importantes do município, e a REGUA protege as minhas matas.\",\n  \"Imbira\": \"Fico no extremo oeste do município, no limite com Guapimirim e Teresópolis.\",\n  \"Ipiranga\": \"Tenho o nome do riacho onde foi proclamada a Independência do Brasil. Fico no sul, no limite com Rio Bonito.\",\n  \"Itaperiti\": \"Fico bem no meio do município, entre Funchal e a Sede.\",\n  \"Jaguari\": \"Fico entre Japuíba e Papucaia, ao lado do Soarinho.\",\n  \"Japuíba\": \"Fui a sede do município até os anos 1920 e tenho uma igreja de 1732, cercada de palmeiras.\",\n  \"João Paulo\": \"Tenho nome de gente, com dois nomes de santos. Fico entre Castália e Santa Maria.\",\n  \"Lagoinha\": \"Uma pedra de 1.420 metros na Serra do Subaio tem o meu nome. Faço limite com Teresópolis.\",\n  \"Maraporã\": \"A RJ-122 passa por mim. Fico no oeste do município, perto de Vecchi.\",\n  \"Marubaí\": \"Fico na beira do rio Macacu, no limite com Itaboraí, e tenho uma Unidade Básica de Saúde.\",\n  \"Matumbo\": \"Tenho um antigo engenho de farinha. Fico no noroeste, perto do Guapiaçu.\",\n  \"Meio da Serra\": \"Fico no extremo nordeste, no meio da subida da serra para Nova Friburgo.\",\n  \"Morro do Céu\": \"O lixo do município já foi levado para cá, e a CEDAE replantou mata na beira do rio.\",\n  \"Morro Frio\": \"Meu nome fala de um morro gelado. Sou pequena e fico entre Matumbo e Serra Queimada.\",\n  \"Nova Ribeira\": \"Virei assentamento rural entre 1964 e 1967. Fico a oeste de Papucaia.\",\n  \"Papucaia\": \"Nasci em volta da Praça dos Colonos e tenho a única estação de trem que restou no município.\",\n  \"Papucainha\": \"Meu nome é o diminutivo de um dos núcleos urbanos do município. Fico a leste dele.\",\n  \"Patis\": \"Sou uma das maiores localidades e fico no extremo leste, no limite com Rio Bonito e Silva Jardim.\",\n  \"Pedreira\": \"Sou também bairro da Sede, numa área que cresce com condomínios ao sul do centro.\",\n  \"Pena\": \"Tenho um antigo posto telegráfico. Sou pequena e fico no extremo nordeste, perto de Nova Friburgo.\",\n  \"Porto Taboado\": \"Já fui um porto de onde barcos levavam produtos pelo rio Macacu até a Baía de Guanabara.\",\n  \"Quizanga\": \"Tenho uma cachoeira com o meu nome e virei assentamento rural nos anos 1960.\",\n  \"Rabelo\": \"Fico entre Funchal e Areia Branca, ao norte de Belém de Tauá.\",\n  \"Raiz da Serra\": \"Sou também bairro de Japuíba, e meu nome diz que fico no pé de uma serra.\",\n  \"Rio do Mato\": \"Meu nome junta água e floresta. Fico entre São José da Boa Morte e Maraporã.\",\n  \"Santa Fé\": \"Tenho o Poço Tenebroso, a Lagoa Azul e um Refúgio de Vida Silvestre.\",\n  \"Santa Maria\": \"Tenho nome de santa e fico no centro-norte, entre o Guapiaçu e Itaperiti.\",\n  \"Santo Amaro\": \"Uma água mineral muito conhecida é engarrafada aqui. Fico no norte, no limite com Nova Friburgo.\",\n  \"São Joaquim\": \"Tenho uma cachoeira com o meu nome e faço limite com Nova Friburgo, a leste da Sede.\",\n  \"São José da Boa Morte\": \"Fui palco de uma luta pela terra e virei assentamento em 1981. A E.M. Engenheiro Elias Faraht fica aqui.\",\n  \"São Miguel\": \"Tenho nome de arcanjo e fico no norte, entre Santo Amaro e Santa Maria.\",\n  \"Sebastiana\": \"Virei assentamento rural entre 1964 e 1967. Fico entre Boa Sorte e Serra Queimada.\",\n  \"Sede\": \"Sou o maior núcleo urbano: tenho a prefeitura, a rodoviária e o único hospital do município.\",\n  \"Serra Queimada\": \"Recebi um assentamento do Banco da Terra e faço limite com Teresópolis, no noroeste.\",\n  \"Setenta\": \"Aqui se encontram a RJ-116 e a RJ-122, e fica a maior fábrica do município.\",\n  \"Soarinho\": \"Tenho uma serra com rampa de voo livre e rochas formadas por um \\\"ponto quente\\\" no interior da Terra.\",\n  \"Tocas\": \"Tenho uma cachoeira com o meu nome. Fico entre a Sede e Castália.\",\n  \"Três Manilhas\": \"Meu nome tem um número. Sou pequena e fico entre Areia Branca e Belém de Tauá.\",\n  \"Valério\": \"Tenho um poço famoso e meu rio deságua no Macacu. Fico entre a Sede e Boca do Mato.\",\n  \"Vecchi\": \"Sou uma das maiores localidades, tenho uma \\\"ilha\\\" com o meu nome e virei assentamento nos anos 1960.\"\n};\n";

/* ---------- peças de código reaproveitadas ---------- */
const CSS_BASE = `body { font-family: Montserrat, Arial, sans-serif; background: #f4f1ea; color: #1d1d1b; margin: 12px; }
h1 { color: #c9a227; text-transform: uppercase; margin: 0 0 8px; }
.jogo { display: flex; gap: 14px; flex-wrap: wrap; align-items: flex-start; }
#mapa { width: 100%; max-width: 340px; background: #dfe6ec; border: 2px solid #1d1d1b; }
.painel { flex: 1; min-width: 160px; background: #fff; border: 2px solid #1d1d1b; padding: 10px 14px; }
.painel h2 { margin: 2px 0 6px; text-transform: uppercase; }
#dica { background: #f6edcf; border-left: 5px solid #c9a227; padding: 6px 10px; font-size: 14px; }
#retorno { font-weight: 800; min-height: 22px; }
.loc { fill: #f3e9cf; stroke: #7a6a4f; stroke-width: 1.5; cursor: pointer; }
.rio { fill: none; stroke: #3b82c4; stroke-width: 4; pointer-events: none; }
button { font: inherit; font-weight: 800; padding: 10px 16px; background: #1d1d1b; color: #fff; border: 0; cursor: pointer; }
input { font: inherit; padding: 8px; border: 2px solid #1d1d1b; }`;
const CSS_JOGO = CSS_BASE + `
.loc:hover { fill: #f8dc8c; }
.loc.acerto { fill: #5a9a3c; }
.loc.erro { fill: #c8423a; }
.loc.certa { fill: #f2b51b; }
.mut { color: #6b6b66; font-size: 13px; margin: 0; text-transform: uppercase; }`;

const HTML_MAPA = `<h1>Cachoeiras de Macacu</h1>
<svg id="mapa" viewBox="0 0 1000 979"></svg>`;

const HTML_RODADA = `<h1>Onde fica?</h1>
<div class="jogo">
  <svg id="mapa" viewBox="0 0 1000 979"></svg>
  <div class="painel">
    <p>Rodada <b id="rodada">1</b> de <b id="total">10</b> · Acertos <b id="acertos">0</b></p>
    <p class="mut">Encontre a localidade</p>
    <h2 id="pergunta"></h2>
    <p id="dica"></p>
    <p id="retorno"></p>
  </div>
</div>`;

const HTML_COMPLETO = `<h1>Onde fica?</h1>
<section id="tela-inicio">
  <p>Encontre no mapa as localidades de Cachoeiras de Macacu.</p>
  <input id="nome" placeholder="Seu apelido" maxlength="20">
  <button id="btn-jogar">Jogar</button>
</section>
<section id="tela-jogo" hidden>
  <div class="jogo">
    <svg id="mapa" viewBox="0 0 1000 979"></svg>
    <div class="painel">
      <p>Rodada <b id="rodada">1</b> de <b id="total">10</b> · Acertos <b id="acertos">0</b> · <b id="tempo">0:00</b></p>
      <p class="mut">Encontre a localidade</p>
      <h2 id="pergunta"></h2>
      <p id="dica"></p>
      <p id="retorno"></p>
    </div>
  </div>
</section>
<section id="tela-fim" hidden>
  <h2>Fim de jogo!</h2>
  <p><b id="r-acertos">0</b> acertos em <b id="r-tempo">0:00</b></p>
  <h3>Ranking</h3>
  <ol id="ranking"></ol>
  <button id="btn-denovo">Jogar de novo</button>
</section>`;

const JS_DESENHAR = `// Desenha o mapa: um path para cada localidade e um para cada rio
const NS = "http://www.w3.org/2000/svg";
const svg = document.querySelector("#mapa");
for (const lugar of MAPA.localidades) {
  const p = document.createElementNS(NS, "path");
  p.setAttribute("d", lugar.d);
  p.setAttribute("class", "loc");
  p.dataset.id = lugar.id;
  svg.appendChild(p);
}
for (const rio of MAPA.rios) {
  const p = document.createElementNS(NS, "path");
  p.setAttribute("d", rio.d);
  p.setAttribute("class", "rio");
  svg.appendChild(p);
}`;

const JS_AJUDANTES = `// Achar uma localidade pelo id e pintar o mapa
const porId = {};
for (const lugar of MAPA.localidades) porId[lugar.id] = lugar;
function nomeDe(id) { return porId[id].nome; }
function pintar(id, classe) { svg.querySelector('[data-id="' + id + '"]').classList.add(classe); }`;

const JS_EMBARALHAR = `// Embaralha uma cópia da lista (o original não muda)
function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}`;

const JS_RESPONDER = `function responder(id) {
  if (bloqueado) return;
  bloqueado = true;
  const alvo = fila[rodada];
  if (id === alvo) {
    acertos++;
    pintar(alvo, "acerto");
    retorno.textContent = "Acertou!";
  } else {
    pintar(id, "erro");
    pintar(alvo, "certa");
    retorno.textContent = "Errou! Você clicou em " + nomeDe(id) + ".";
  }
  rodada++;
  placarAcertos.textContent = acertos;
  setTimeout(proxima, 1500);
}`;

const JS_RODADA_INICIO = `${JS_DESENHAR}

${JS_AJUDANTES}

${JS_EMBARALHAR}

// O estado do jogo
const RODADAS = 10;
const fila = embaralhar(MAPA.localidades.map(l => String(l.id))).slice(0, RODADAS);
let rodada = 0, acertos = 0, bloqueado = false;

const pergunta = document.querySelector("#pergunta");
const dica = document.querySelector("#dica");
const retorno = document.querySelector("#retorno");
const placarRodada = document.querySelector("#rodada");
const placarAcertos = document.querySelector("#acertos");

function proxima() {
  svg.querySelectorAll(".erro").forEach(p => p.classList.remove("erro"));
  if (rodada >= RODADAS) {
    retorno.textContent = "Fim de jogo! Você acertou " + acertos + " de " + RODADAS + ".";
    return;
  }
  bloqueado = false;
  const nome = nomeDe(fila[rodada]);
  pergunta.textContent = nome;
  dica.textContent = DICAS[nome] || "";
  retorno.textContent = "";
  placarRodada.textContent = rodada + 1;
}

// Um clique no mapa: descobre qual localidade foi clicada
svg.addEventListener("click", function (evento) {
  const p = evento.target.closest(".loc");
  if (p) responder(p.dataset.id);
});
`;

const JS_TELAS = `${JS_DESENHAR}

${JS_AJUDANTES}

${JS_EMBARALHAR}

// O estado do jogo
const RODADAS = 10;
let fila = [], rodada = 0, acertos = 0, bloqueado = false;
let inicio = 0, relogio = null;

const $ = s => document.querySelector(s);
const pergunta = $("#pergunta"), dica = $("#dica"), retorno = $("#retorno");
const placarRodada = $("#rodada"), placarAcertos = $("#acertos"), tempo = $("#tempo");
const telaInicio = $("#tela-inicio"), telaJogo = $("#tela-jogo"), telaFim = $("#tela-fim");

function limparMapa() {
  svg.querySelectorAll(".loc").forEach(p => p.setAttribute("class", "loc"));
}

function proxima() {
  svg.querySelectorAll(".erro").forEach(p => p.classList.remove("erro"));
  if (rodada >= RODADAS) { terminar(); return; }
  bloqueado = false;
  const nome = nomeDe(fila[rodada]);
  pergunta.textContent = nome;
  dica.textContent = DICAS[nome] || "";
  retorno.textContent = "";
  placarRodada.textContent = rodada + 1;
}

${JS_RESPONDER}

svg.addEventListener("click", function (evento) {
  const p = evento.target.closest(".loc");
  if (p) responder(p.dataset.id);
});
$("#btn-jogar").addEventListener("click", comecar);
$("#btn-denovo").addEventListener("click", comecar);
`;

const JS_TEMPO_SOL = `// Transforma segundos em minutos:segundos (65 vira 1:05)
function fmt(seg) {
  const m = Math.floor(seg / 60);
  const s = Math.floor(seg % 60);
  return m + ":" + String(s).padStart(2, "0");
}

function comecar() {
  telaInicio.hidden = true; telaJogo.hidden = false; telaFim.hidden = true;
  fila = embaralhar(MAPA.localidades.map(l => String(l.id))).slice(0, RODADAS);
  rodada = 0; acertos = 0; placarAcertos.textContent = 0;
  limparMapa();
  inicio = Date.now();
  clearInterval(relogio);
  relogio = setInterval(function () {
    tempo.textContent = fmt((Date.now() - inicio) / 1000);
  }, 250);
  proxima();
}

function terminar() {
  clearInterval(relogio);
  const segundos = (Date.now() - inicio) / 1000;
  telaJogo.hidden = true; telaFim.hidden = false;
  $("#r-acertos").textContent = acertos;
  $("#r-tempo").textContent = fmt(segundos);
}`;

const JS_RANKING_SOL = `// O ranking fica guardado neste navegador
const CHAVE = "ranking_ondefica";
function lerRanking() {
  return JSON.parse(localStorage.getItem(CHAVE) || "[]");
}

// Mais acertos primeiro; no empate, menos tempo primeiro
function ordenar(lista) {
  return lista.sort(function (a, b) {
    if (b.acertos !== a.acertos) return b.acertos - a.acertos;
    return a.tempo - b.tempo;
  });
}

function salvarPartida(partida) {
  const lista = lerRanking();
  lista.push(partida);
  localStorage.setItem(CHAVE, JSON.stringify(ordenar(lista)));
}

function mostrarRanking() {
  const lista = ordenar(lerRanking()).slice(0, 5);
  const ol = $("#ranking");
  ol.innerHTML = "";
  for (const p of lista) {
    const li = document.createElement("li");
    li.textContent = p.nome + " · " + p.acertos + " acertos · " + fmt(p.tempo);
    ol.appendChild(li);
  }
}`;

const JS_TERMINAR_RANKING = `function terminar() {
  clearInterval(relogio);
  const segundos = (Date.now() - inicio) / 1000;
  telaJogo.hidden = true; telaFim.hidden = false;
  $("#r-acertos").textContent = acertos;
  $("#r-tempo").textContent = fmt(segundos);
  const nome = $("#nome").value.trim() || "Anônimo";
  salvarPartida({ nome: nome, acertos: acertos, tempo: Math.round(segundos * 10) / 10 });
  mostrarRanking();
}`;

const JS_FMT_COMECAR = JS_TEMPO_SOL.split("function terminar()")[0].trim();

/* o jogo completo, ponto de partida do projeto: as dicas ficam no topo e decidem quais lugares entram no jogo */
const DICAS_PROJETO = `// AS SUAS DICAS: só as localidades com dica entram no jogo.
// O nome precisa ser escrito igual ao do mapa (veja o arquivo mapa.js).
const DICAS = {
  "Areal": "A Cachoeira do Messias, que aparece nas fotos do Atlas, fica aqui. Faço limite com Teresópolis.",
  "Papucaia": "Nasci em volta da Praça dos Colonos e tenho a única estação de trem que restou no município.",
  "Japuíba": "Fui a sede do município até os anos 1920 e tenho uma igreja de 1732, cercada de palmeiras."
};

const TITULO = "Onde fica?";
const RODADAS = 3;`;

const JOGO_COMPLETO = DICAS_PROJETO + "\n\n" + JS_TELAS
  .replace("const RODADAS = 10;\n", "")
  .replace("// O estado do jogo\n", "// O estado do jogo\nconst porNome = {};\nfor (const lugar of MAPA.localidades) porNome[lugar.nome] = lugar;\nconst sorteaveis = Object.keys(DICAS).filter(n => porNome[n]).map(n => String(porNome[n].id));\ndocument.querySelector(\"#total\").textContent = RODADAS;\n")
  + "\n" + JS_FMT_COMECAR.replace("embaralhar(MAPA.localidades.map(l => String(l.id)))", "embaralhar(sorteaveis)")
  + "\n\n" + JS_RANKING_SOL + "\n\n" + JS_TERMINAR_RANKING + "\n";
const JOGO_PROJETO = JOGO_COMPLETO.replace("// O estado do jogo\n", "document.querySelector(\"h1\").textContent = TITULO;\n\n// O estado do jogo\n");


CURSO.unidades.push({
  id: "u3", num: 3, cor: "ouro", tipo: "Jogo 2 · mapas", titulo: "Onde fica?",
  medalha: { nome: "Cartógrafo(a) digital", sigla: "U3" },
  resumo: { aluno: "Faça um jogo de clicar no mapa, com cronômetro e ranking, como o Onde fica?.", prof: "Mapas em SVG, dados geográficos, eventos de clique, sorteio, tempo e armazenamento local." },
  apresentacao: {
    aluno: "<p>No Onde fica?, aparece o nome de uma localidade e você precisa clicar nela no mapa. Nesta unidade, você vai construir um jogo assim, com o mapa de verdade das 61 localidades de Cachoeiras de Macacu. Vai aprender a desenhar com números, transformar dados em mapa, reconhecer o clique, sortear as perguntas, contar o tempo e guardar um ranking.</p>",
    prof: "<p>A unidade acompanha o jogo Onde fica? (atlasmacacu.github.io/ondefica). Conceitos: SVG (sistema de coordenadas, viewBox, formas e path), criação de elementos com namespace, dados em objetos e listas, delegação de eventos, embaralhamento (Fisher-Yates), estado do jogo, temporizadores, formatação de tempo, localStorage, JSON e ordenação com dois critérios. O mapa usado nas práticas é uma versão simplificada da base oficial de localidades (Lei nº 2.428/2019). Duração sugerida: 10 a 12 aulas de 50 minutos.</p>"
  },
  licoes: [

  /* ------------------------------------------------------------------ */
  { id: "u3-l1", titulo: "Desenhar com números: o SVG", minutos: 40,
    resumo: { aluno: "Descubra como o computador desenha um mapa usando só números.", prof: "SVG: sistema de coordenadas, viewBox, rect, circle, line e text." },
    objetivos: { aluno: ["Entender as coordenadas x e y da tela", "Desenhar retângulos, círculos, linhas e textos", "Usar o viewBox para dar zoom"],
                 prof: ["Compreender o sistema de coordenadas do SVG (y cresce para baixo)", "Usar elementos básicos de desenho vetorial", "Relacionar o viewBox à escala e ao zoom de um mapa"] },
    blocos: [
      { t: "img", src: "img/onde-inicio.jpg", alt: "Tela inicial do jogo Onde fica?, com quatro escalas: Cachoeiras de Macacu, Rio de Janeiro, Brasil e Mundo", leg: "O Onde fica? do Atlas Macacu: escolha a escala e encontre os lugares no mapa." },
      { t: "h", x: "Um mapa feito de números" },
      { t: "txt", x: "<p>Abra o Onde fica? e dê zoom no mapa. As linhas continuam lisinhas, não ficam quadriculadas como uma foto ampliada. Isso acontece porque o mapa não é uma foto: é um <b>desenho feito de números</b>, no formato <b>SVG</b>. Em vez de guardar milhões de pontinhos coloridos, o SVG guarda instruções como \"faça um círculo neste lugar, com este tamanho\". O navegador desenha de novo a cada zoom.</p>" },
      { t: "img", src: "img/onde-anotado.jpg", alt: "Tela do jogo com quatro partes destacadas: o mapa em SVG, o placar com cronômetro, a pergunta com a dica e os botões de zoom", leg: "As partes do jogo que você vai construir nesta unidade." },
      { t: "h", x: "As coordenadas" },
      { t: "txt", x: "<p>Todo ponto do desenho tem dois números: <b>x</b> (quanto anda para a direita) e <b>y</b> (quanto anda para baixo). O ponto (0, 0) fica no <b>canto de cima, à esquerda</b>. Atenção: na Matemática, o y cresce para cima; no SVG, ele cresce <b>para baixo</b>, como as linhas de um caderno.</p>" },
      { t: "cod", lang: "html", x: `<svg viewBox="0 0 400 300">
  <rect x="20" y="20" width="360" height="260" fill="#cfe3b0" />
  <line x1="20" y1="200" x2="380" y2="120" stroke="#c8423a" stroke-width="6" />
  <circle cx="200" cy="150" r="14" fill="#1d1d1b" />
  <text x="222" y="156">Papucaia</text>
</svg>` },
      { t: "tab", cab: ["Forma", "O que os números dizem"], linhas: [
        ["<code>&lt;rect&gt;</code> retângulo", "<code>x</code> e <code>y</code>: o canto de cima à esquerda; <code>width</code> e <code>height</code>: largura e altura."],
        ["<code>&lt;circle&gt;</code> círculo", "<code>cx</code> e <code>cy</code>: o centro; <code>r</code>: o raio."],
        ["<code>&lt;line&gt;</code> linha", "<code>x1</code>, <code>y1</code>: onde começa; <code>x2</code>, <code>y2</code>: onde termina. Precisa de <code>stroke</code> (cor da linha)."],
        ["<code>&lt;text&gt;</code> texto", "<code>x</code> e <code>y</code>: onde o texto começa."],
        ["<code>fill</code> e <code>stroke</code>", "Cor de dentro e cor do contorno. <code>stroke-width</code> é a grossura do contorno."]] },
      { t: "h", x: "O viewBox: a janela do desenho" },
      { t: "txt", x: "<p>O <code>viewBox=\"0 0 400 300\"</code> diz: <b>mostre a parte do desenho que começa em (0, 0) e tem 400 de largura e 300 de altura</b>. Se você mudar para <code>viewBox=\"100 75 200 150\"</code>, a janela fica menor e mostra só o meio: é um <b>zoom</b>! Os botões + e − do Onde fica? fazem exatamente isso: mudam os números do viewBox.</p>" },
      { t: "pratica", id: "u3-p1", titulo: "Meu primeiro mapa", xp: 30,
        inst: "<p>Este é o começo de um mapa de uma cidade imaginária. Mexa nos números e veja o desenho mudar. Depois, cumpra o desafio. Experimente também mudar o viewBox para dar zoom.</p>",
        arqs: { "index.html": `<h1>Meu primeiro mapa</h1>
<svg viewBox="0 0 400 300" width="400" style="max-width:100%;border:2px solid #1d1d1b">
  <!-- o fundo (o mar, por exemplo) -->
  <rect x="0" y="0" width="400" height="300" fill="#dfe6ec" />

  <!-- desenhe aqui embaixo -->

</svg>` },
        edit: ["index.html"],
        desafio: { x: "<p>Desenhe um mapa com:<br>1. Um <b>retângulo</b> verde para o terreno (além do fundo).<br>2. Pelo menos um <b>círculo</b> para uma cidade.<br>3. Uma <b>linha</b> para uma estrada ou rio, com <code>stroke</code>.<br>4. Um <b>texto</b> com o nome da cidade.<br>5. Tudo dentro da janela de 400 por 300.</p>",
          testes: [
            ["O desenho tem um viewBox", d => !!d.querySelector("svg[viewBox]")],
            ["Pelo menos 2 retângulos (o fundo e o terreno)", d => d.querySelectorAll("svg rect").length >= 2],
            ["Pelo menos um círculo com raio maior que zero", d => [...d.querySelectorAll("svg circle")].some(c => +c.getAttribute("r") > 0)],
            ["Uma linha com cor de contorno", d => [...d.querySelectorAll("svg line")].some(l => l.getAttribute("stroke") || getComputedStyle(l).stroke !== "none")],
            ["Um texto com o nome da cidade", d => [...d.querySelectorAll("svg text")].some(t => t.textContent.trim().length > 1)],
            ["Os círculos estão dentro da janela", d => [...d.querySelectorAll("svg circle")].every(c => +c.getAttribute("cx") >= 0 && +c.getAttribute("cx") <= 400 && +c.getAttribute("cy") >= 0 && +c.getAttribute("cy") <= 300)]
          ], dica: "Copie uma linha do exemplo desta lição (a do círculo, por exemplo) e troque só os números e a cor." },
        solucao: { "index.html": `<h1>Meu primeiro mapa</h1>
<svg viewBox="0 0 400 300" width="400" style="max-width:100%;border:2px solid #1d1d1b">
  <rect x="0" y="0" width="400" height="300" fill="#dfe6ec" />
  <rect x="30" y="30" width="340" height="240" fill="#cfe3b0" />
  <line x1="30" y1="220" x2="370" y2="90" stroke="#3b82c4" stroke-width="8" />
  <circle cx="190" cy="140" r="12" fill="#1d1d1b" />
  <text x="208" y="146">Vila Nova</text>
</svg>` } },
      { t: "quiz", q: "No SVG, o que acontece com um ponto quando o seu <b>y</b> aumenta?", ops: ["Ele vai para cima", "Ele vai para baixo", "Ele vai para a direita"], certa: 1, exp: "No SVG, o y cresce para baixo, a partir do canto de cima da tela. Na Matemática é ao contrário." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u3-l2", titulo: "Formas livres: o path", minutos: 40,
    resumo: { aluno: "Desenhe qualquer forma ligando pontos, como as localidades do mapa.", prof: "O elemento path e os comandos M, L e Z; classes CSS em SVG." },
    objetivos: { aluno: ["Desenhar formas com o path", "Entender os comandos M, L e Z", "Pintar as formas com CSS"],
                 prof: ["Descrever polígonos com o atributo d (M, L, Z)", "Relacionar polígonos às feições de um mapa vetorial", "Estilizar elementos SVG com classes e as propriedades fill e stroke"] },
    blocos: [
      { t: "h", x: "Ligue os pontos" },
      { t: "txt", x: "<p>Uma localidade não é um retângulo nem um círculo: tem uma forma livre, cheia de curvas. Para isso existe o <code>&lt;path&gt;</code> (caminho). Ele funciona como aquele passatempo de ligar os pontos: você diz onde a caneta começa e para onde ela vai.</p>" },
      { t: "cod", lang: "html", x: `<svg viewBox="0 0 400 300">
  <path class="loc" d="M 60 40 L 220 60 L 190 220 L 40 180 Z" />
</svg>` },
      { t: "tab", cab: ["Comando", "Em português"], linhas: [
        ["<code>M 60 40</code>", "<b>M</b>ova a caneta, sem riscar, até x = 60, y = 40."],
        ["<code>L 220 60</code>", "Risque uma <b>L</b>inha até x = 220, y = 60."],
        ["<code>Z</code>", "Feche a forma, voltando ao ponto do começo."]] },
      { t: "txt", x: "<p>No mapa do Onde fica?, cada localidade é um path com dezenas ou centenas de pontos. Veja o começo da localidade Agrobrasil, no arquivo do jogo:</p>" },
      { t: "cod", lang: "js", rot: "js/escalas/cachoeiras.js (trecho)", x: `{"id":1,"nome":"Agrobrasil","d":"M520.3,795.7L519.6,795.1L519.5,793.9L520.3,791.4L519.6,790.3 ..."}` },
      { t: "nota", tipo: "curio", titulo: "De onde vêm esses números?", x: "<p>A prefeitura guarda o mapa oficial das localidades com latitude e longitude. Para o jogo, essas coordenadas foram convertidas em números de tela, de 0 a 1000, por uma <b>projeção cartográfica</b>: a mesma ideia que os cartógrafos usam para passar a Terra, que é redonda, para o papel, que é plano.</p>" },
      { t: "h", x: "Pintando com CSS" },
      { t: "txt", x: "<p>Em vez de escrever a cor em cada forma, dê uma <b>classe</b> a ela e pinte no CSS. No SVG, a cor de dentro se chama <code>fill</code> e a do contorno, <code>stroke</code>.</p>" },
      { t: "cod", lang: "css", x: `.loc { fill: #f3e9cf; stroke: #7a6a4f; stroke-width: 2; }
.vizinha { fill: #cfe3b0; }` },
      { t: "pratica", id: "u3-p2", titulo: "Duas localidades vizinhas", xp: 35,
        inst: "<p>Já existe uma localidade desenhada. Mude os números dela e veja a forma mudar.</p>",
        arqs: { "index.html": `<h1>Duas vizinhas</h1>
<svg viewBox="0 0 400 300" width="400" style="max-width:100%">
  <path class="loc" d="M 60 40 L 220 60 L 190 220 L 40 180 Z" />
  <text x="100" y="130">Vila A</text>

</svg>`, "estilo.css": `svg { background: #dfe6ec; border: 2px solid #1d1d1b; }
.loc { fill: #f3e9cf; stroke: #7a6a4f; stroke-width: 2; }
text { font-weight: 700; font-size: 16px; }` },
        edit: ["index.html", "estilo.css"],
        desafio: { x: "<p>1. Desenhe uma <b>segunda localidade</b> com path, com pelo menos 4 pontos, e dê a ela a classe <code>loc</code>.<br>2. Faça as duas serem <b>vizinhas</b>: a nova deve usar dois pontos da primeira (por exemplo, <code>220 60</code> e <code>190 220</code>), para que elas dividam um limite.<br>3. Coloque um <b>texto</b> com o nome da nova localidade.<br>4. No CSS, crie a classe <code>vizinha</code> com outra cor e dê essa classe também ao novo path (<code>class=\"loc vizinha\"</code>).</p>",
          testes: [
            ["Pelo menos 2 paths com a classe loc", d => d.querySelectorAll("path.loc").length >= 2],
            ["Todos os paths começam com M e terminam com Z", d => [...d.querySelectorAll("path")].every(p => /^\s*M/i.test(p.getAttribute("d")) && /Z\s*$/i.test(p.getAttribute("d")))],
            ["O novo path tem pelo menos 4 pontos", d => [...d.querySelectorAll("path.loc")].slice(1).some(p => (p.getAttribute("d").match(/[ML]/gi) || []).length >= 4)],
            ["As duas dividem um limite (2 pontos iguais)", d => { const pts = p => (p.getAttribute("d").match(/-?\d+(\.\d+)?[\s,]+-?\d+(\.\d+)?/g) || []).map(s => s.trim().split(/[\s,]+/).map(Number).join(",")); const ps = [...d.querySelectorAll("path.loc")]; if (ps.length < 2) return false; const a = new Set(pts(ps[0])); return ps.slice(1).some(p => pts(p).filter(x => a.has(x)).length >= 2); }],
            ["Um texto para cada localidade", d => d.querySelectorAll("svg text").length >= 2],
            ["A classe vizinha tem uma cor no CSS e está no novo path", (d, s) => /\.vizinha\s*\{[^}]*fill/.test(s.css) && !!d.querySelector("path.vizinha")]
          ], dica: "Comece o novo path num ponto da primeira localidade: M 220 60 L 340 80 L 330 240 L 190 220 Z." },
        solucao: { "index.html": `<h1>Duas vizinhas</h1>
<svg viewBox="0 0 400 300" width="400" style="max-width:100%">
  <path class="loc" d="M 60 40 L 220 60 L 190 220 L 40 180 Z" />
  <text x="100" y="130">Vila A</text>
  <path class="loc vizinha" d="M 220 60 L 340 80 L 330 240 L 190 220 Z" />
  <text x="240" y="150">Vila B</text>
</svg>`, "estilo.css": `svg { background: #dfe6ec; border: 2px solid #1d1d1b; }
.loc { fill: #f3e9cf; stroke: #7a6a4f; stroke-width: 2; }
.vizinha { fill: #cfe3b0; }
text { font-weight: 700; font-size: 16px; }` } },
      { t: "quiz", q: "No path, para que serve o <code>Z</code> no final?", ops: ["Para dar zoom na forma", "Para fechar a forma, voltando ao primeiro ponto", "Para apagar a forma"], certa: 1, exp: "Z fecha o caminho com uma linha até o ponto onde a caneta começou." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u3-l3", titulo: "Dos dados ao mapa", minutos: 45,
    resumo: { aluno: "Desenhe as 61 localidades de verdade a partir de uma lista de dados.", prof: "Dados geográficos em objetos e listas; createElementNS; for...of; atributos data-." },
    objetivos: { aluno: ["Ler os dados do mapa: nome, id e forma", "Criar formas SVG com JavaScript", "Desenhar as 61 localidades e os rios com um laço"],
                 prof: ["Interpretar uma estrutura de dados geográficos (lista de objetos)", "Criar elementos SVG com createElementNS e setAttribute", "Associar dados aos elementos com data-atributos"] },
    blocos: [
      { t: "h", x: "Um mapa guardado numa lista" },
      { t: "txt", x: "<p>Ninguém escreveu à mão os 61 paths do mapa. Eles ficam guardados numa <b>lista de objetos</b>, como as fichas do Palavras do Atlas. Cada localidade tem um <b>id</b> (um número), um <b>nome</b> e a <b>forma</b> (o <code>d</code> do path). O JavaScript lê a lista e desenha tudo com um laço.</p>" },
      { t: "cod", lang: "js", rot: "mapa.js (como os dados são organizados)", x: `const MAPA = {
  largura: 1000,
  altura: 978,
  localidades: [
    { id: 1, nome: "Agrobrasil", d: "M520,796L520,791L514,785..." },
    { id: 2, nome: "Anil", d: "M118,331L119,327..." },
    // ... mais 59 localidades
  ],
  rios: [
    { nome: "Rio São João", d: "M778,856L775,842..." },
    // ... mais 2 rios
  ]
};` },
      { t: "h", x: "Criar formas com JavaScript" },
      { t: "txt", x: "<p>No Palavras do Atlas, usamos <code>document.createElement(\"div\")</code>. Para o SVG é quase igual, mas com um detalhe: precisamos dizer que a forma é do SVG, usando o endereço do SVG, que chamamos de <code>NS</code>. Sem ele, o navegador cria a forma, mas não a desenha.</p>" },
      { t: "cod", lang: "js", x: `const NS = "http://www.w3.org/2000/svg";
const svg = document.querySelector("#mapa");

for (const lugar of MAPA.localidades) {
  const p = document.createElementNS(NS, "path"); // uma forma nova do SVG
  p.setAttribute("d", lugar.d);                   // o desenho
  p.setAttribute("class", "loc");                 // a classe, para o CSS
  p.dataset.id = lugar.id;                        // guarda o id na forma
  svg.appendChild(p);                             // coloca no mapa
}` },
      { t: "tab", cab: ["Pedaço", "Em português"], linhas: [
        ["<code>for (const lugar of MAPA.localidades)</code>", "Para cada localidade da lista, chame-a de lugar e faça o que está nas chaves."],
        ["<code>setAttribute(\"d\", lugar.d)</code>", "Coloque na forma o atributo d com o desenho daquela localidade."],
        ["<code>p.dataset.id = lugar.id</code>", "Cria o atributo <code>data-id</code>. É como uma etiqueta escondida: quando alguém clicar, saberemos qual localidade é."]] },
      { t: "nota", tipo: "dica", titulo: "Um balão com o nome", x: "<p>Se você colocar um <code>&lt;title&gt;</code> dentro de uma forma, o nome aparece quando o mouse para em cima dela:</p><pre><code>const titulo = document.createElementNS(NS, \"title\");\ntitulo.textContent = lugar.nome;\np.appendChild(titulo);</code></pre>" },
      { t: "pratica", id: "u3-p3", titulo: "As 61 localidades", xp: 40,
        inst: "<p>O arquivo <code>mapa.js</code> já tem os dados (abra e veja: são só números!). O mapa ainda está vazio. Escreva o código no <code>jogo.js</code>.</p>",
        arqs: { "jogo.js": `const NS = "http://www.w3.org/2000/svg";
const svg = document.querySelector("#mapa");

// 1. Para cada localidade, crie um path com d, classe "loc" e data-id

`, "mapa.js": MAPA_JS, "index.html": HTML_MAPA, "estilo.css": CSS_BASE },
        edit: ["jogo.js"], ordemJS: ["mapa.js", "jogo.js"],
        desafio: { x: "<p>1. Desenhe as <b>61 localidades</b>, cada uma com a classe <code>loc</code> e o <code>data-id</code>.<br>2. Dentro de cada localidade, coloque um <code>title</code> com o nome (o balão).<br>3. Depois, desenhe também os <b>3 rios</b> da lista <code>MAPA.rios</code>, com a classe <code>rio</code>.</p>",
          testes: [
            ["61 localidades no mapa", d => d.querySelectorAll("#mapa path.loc").length === 61],
            ["Cada localidade tem o seu data-id", d => { const ps = [...d.querySelectorAll("#mapa path.loc")]; return ps.length === 61 && new Set(ps.map(p => p.dataset.id)).size === 61; }],
            ["Cada localidade tem um title com o nome", d => [...d.querySelectorAll("#mapa path.loc")].every(p => p.querySelector("title") && p.querySelector("title").textContent.length > 1)],
            ["O title de Papucaia está certo", d => [...d.querySelectorAll("#mapa path.loc title")].some(t => t.textContent === "Papucaia")],
            ["Os 3 rios aparecem com a classe rio", d => d.querySelectorAll("#mapa path.rio").length === 3],
            ["Os rios ficam por cima das localidades", d => { const t = [...d.querySelectorAll("#mapa path")]; return t.length > 0 && t[t.length - 1].classList.contains("rio"); }]
          ], dica: "Copie o laço do exemplo da lição. Depois, faça um segundo laço igual para MAPA.rios, sem o data-id." },
        solucao: { "jogo.js": `const NS = "http://www.w3.org/2000/svg";
const svg = document.querySelector("#mapa");

for (const lugar of MAPA.localidades) {
  const p = document.createElementNS(NS, "path");
  p.setAttribute("d", lugar.d);
  p.setAttribute("class", "loc");
  p.dataset.id = lugar.id;
  const titulo = document.createElementNS(NS, "title");
  titulo.textContent = lugar.nome;
  p.appendChild(titulo);
  svg.appendChild(p);
}
for (const rio of MAPA.rios) {
  const p = document.createElementNS(NS, "path");
  p.setAttribute("d", rio.d);
  p.setAttribute("class", "rio");
  svg.appendChild(p);
}
` } },
      { t: "quiz", q: "Por que guardamos o id em cada forma com <code>data-id</code>?", ops: ["Para mudar a cor da forma", "Para saber qual localidade foi clicada", "Para o mapa carregar mais rápido"], certa: 1, exp: "O data-id é uma etiqueta escondida. Quando alguém clica numa forma, lemos o data-id e sabemos qual localidade é." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u3-l4", titulo: "Clicar no mapa", minutos: 40,
    resumo: { aluno: "Faça o mapa responder quando alguém clica numa localidade.", prof: "Delegação de eventos, event.target e closest, classList, :hover em SVG." },
    objetivos: { aluno: ["Descobrir qual localidade foi clicada", "Mostrar o nome dela na tela", "Destacar a forma com uma classe e com o mouse em cima"],
                 prof: ["Usar um único ouvinte de eventos no elemento pai (delegação)", "Identificar o alvo do clique com event.target e closest", "Alterar o estado visual com classList e a pseudo-classe :hover"] },
    blocos: [
      { t: "h", x: "Um ouvido para o mapa inteiro" },
      { t: "txt", x: "<p>Poderíamos colocar um <code>addEventListener</code> em cada uma das 61 formas. Mas existe um jeito mais esperto: um só ouvinte, no mapa inteiro. Quando alguém clica, o evento \"sobe\" da forma clicada até o mapa, e lá perguntamos: <b>em quem foi o clique?</b></p>" },
      { t: "cod", lang: "js", x: `svg.addEventListener("click", function (evento) {
  const p = evento.target.closest(".loc"); // a localidade clicada (ou nada)
  if (!p) return;                          // clicou fora de uma localidade
  const id = p.dataset.id;                 // a etiqueta escondida
  console.log("Clicou na localidade", id);
});` },
      { t: "tab", cab: ["Pedaço", "Em português"], linhas: [
        ["<code>evento.target</code>", "O elemento exato onde o clique aconteceu."],
        ["<code>.closest(\".loc\")</code>", "Ele mesmo ou o parente mais próximo com a classe loc. Se não houver, dá <code>null</code>."],
        ["<code>if (!p) return;</code>", "Se não achou localidade, pare aqui."],
        ["<code>p.classList.add(\"marcada\")</code>", "Acrescenta uma classe à forma. <code>remove</code> tira."]] },
      { t: "h", x: "Do id ao nome" },
      { t: "txt", x: "<p>O clique nos dá o id. Para achar o nome, procuramos na lista a localidade com aquele id. O <code>find</code> faz isso: percorre a lista e devolve o primeiro item que combina.</p>" },
      { t: "cod", lang: "js", x: `const lugar = MAPA.localidades.find(l => String(l.id) === id);
info.textContent = lugar.nome;` },
      { t: "nota", tipo: "atencao", titulo: "Texto ou número?", x: "<p>O <code>data-id</code> sempre volta como <b>texto</b> (\"7\"), e o id da lista é um <b>número</b> (7). Para o <code>===</code> dar certo, transformamos o número em texto com <code>String(l.id)</code>.</p>" },
      { t: "pratica", id: "u3-p4", titulo: "Que lugar é este?", xp: 40,
        inst: "<p>O mapa já está desenhado (é a solução da lição anterior, sem o balão). Agora ele precisa responder ao clique.</p>",
        arqs: { "jogo.js": JS_DESENHAR + `

const info = document.querySelector("#info");
// escreva aqui o que acontece no clique
`, "mapa.js": MAPA_JS, "index.html": HTML_MAPA.replace("</svg>", `</svg>
<p>Você clicou em: <b id="info">nenhum lugar ainda</b></p>`), "estilo.css": CSS_BASE + `
.loc.marcada { fill: #f2b51b; }` },
        edit: ["jogo.js", "estilo.css"], ordemJS: ["mapa.js", "jogo.js"],
        desafio: { x: "<p>1. Quando alguém clicar numa localidade, mostre o <b>nome</b> dela em <code>#info</code>.<br>2. Dê à localidade clicada a classe <code>marcada</code> (ela fica amarela).<br>3. Só uma pode ficar marcada: antes de marcar a nova, tire a classe da anterior.<br>4. No CSS, crie a regra <code>.loc:hover</code> com outra cor de <code>fill</code>, para a localidade acender quando o mouse passar.</p>",
          testes: [
            ["Clicar numa localidade mostra o nome dela", d => { const p = d.querySelector('#mapa [data-id="41"]'); p.dispatchEvent(new MouseEvent("click", { bubbles: true })); const n = MAPA.localidades.find(l => l.id === 41).nome; return d.querySelector("#info").textContent.trim() === n; }],
            ["A localidade clicada fica marcada", d => { const p = d.querySelector('#mapa [data-id="12"]'); p.dispatchEvent(new MouseEvent("click", { bubbles: true })); return p.classList.contains("marcada"); }],
            ["Só uma localidade fica marcada", d => { d.querySelector('#mapa [data-id="5"]').dispatchEvent(new MouseEvent("click", { bubbles: true })); d.querySelector('#mapa [data-id="30"]').dispatchEvent(new MouseEvent("click", { bubbles: true })); return d.querySelectorAll("#mapa .marcada").length === 1 && d.querySelector('#mapa [data-id="30"]').classList.contains("marcada"); }],
            ["Clicar fora das localidades não dá erro", d => { d.querySelector("#mapa").dispatchEvent(new MouseEvent("click", { bubbles: true })); return true; }],
            ["Existe a regra .loc:hover com fill", (d, s) => /\.loc:hover\s*\{[^}]*fill/.test(s.css)]
          ], dica: "Para tirar a marca da anterior: const antiga = svg.querySelector(\".marcada\"); if (antiga) antiga.classList.remove(\"marcada\");" },
        solucao: { "jogo.js": JS_DESENHAR + `

const info = document.querySelector("#info");
svg.addEventListener("click", function (evento) {
  const p = evento.target.closest(".loc");
  if (!p) return;
  const lugar = MAPA.localidades.find(l => String(l.id) === p.dataset.id);
  info.textContent = lugar.nome;
  const antiga = svg.querySelector(".marcada");
  if (antiga) antiga.classList.remove("marcada");
  p.classList.add("marcada");
});
`, "estilo.css": CSS_BASE + `
.loc.marcada { fill: #f2b51b; }
.loc:hover { fill: #f8dc8c; }` } },
      { t: "quiz", q: "O que <code>evento.target.closest(\".loc\")</code> devolve quando o clique é no fundo do mapa, fora das localidades?", ops: ["A primeira localidade da lista", "null (nada)", "Um erro na tela"], certa: 1, exp: "Se nem o elemento clicado nem os parentes dele têm a classe loc, o closest devolve null. Por isso testamos com if (!p) return." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u3-l5", titulo: "Sortear sem repetir", minutos: 40,
    resumo: { aluno: "Embaralhe as localidades como um baralho e pegue as 10 primeiras.", prof: "Algoritmo de Fisher-Yates, cópia de listas, map e slice." },
    objetivos: { aluno: ["Embaralhar uma lista como um baralho", "Pegar só uma parte da lista", "Sortear 10 localidades sem repetir"],
                 prof: ["Implementar o embaralhamento de Fisher-Yates", "Copiar listas com o operador de espalhamento", "Transformar e recortar listas com map e slice"] },
    blocos: [
      { t: "h", x: "O problema do sorteio" },
      { t: "txt", x: "<p>No Palavras do Atlas, sorteamos <b>uma</b> palavra com <code>Math.random</code>. No Onde fica?, são 10 rodadas, e seria chato a mesma localidade cair duas vezes. A solução é pensar como num baralho: <b>embaralhe tudo</b> e pegue as 10 cartas de cima.</p>" },
      { t: "h", x: "Como embaralhar" },
      { t: "txt", x: "<p>Existe um jeito clássico, inventado por dois matemáticos, Fisher e Yates. Comece pela última carta e troque-a com uma carta sorteada entre ela e as de antes. Depois, faça o mesmo com a penúltima, e assim por diante, até a primeira.</p>" },
      { t: "cod", lang: "js", x: JS_EMBARALHAR },
      { t: "tab", cab: ["Pedaço", "Em português"], linhas: [
        ["<code>[...lista]</code>", "Uma cópia da lista. Assim a lista original fica como estava."],
        ["<code>for (let i = copia.length - 1; i &gt; 0; i--)</code>", "Conte de trás para a frente: da última posição até a 1."],
        ["<code>Math.floor(Math.random() * (i + 1))</code>", "Sorteia uma posição de 0 até i."],
        ["<code>[copia[i], copia[j]] = [copia[j], copia[i]]</code>", "Troca as duas cartas de lugar."]] },
      { t: "h", x: "Duas ferramentas de listas" },
      { t: "cod", lang: "js", x: `const nomes = MAPA.localidades.map(l => l.nome);  // ["Agrobrasil", "Anil", ...]
const dez = embaralhar(nomes).slice(0, 10);        // as 10 primeiras do baralho` },
      { t: "txt", x: "<p><code>map</code> cria uma lista nova transformando cada item: aqui, de cada localidade, pegamos só o nome. <code>slice(0, 10)</code> recorta um pedaço da lista: da posição 0 até antes da 10.</p>" },
      { t: "pratica", id: "u3-p5", titulo: "O baralho de localidades", xp: 40,
        inst: "<p>Complete a função <code>embaralhar</code> e mostre na página uma lista com 10 localidades sorteadas. Cada vez que o resultado recarregar, a lista muda.</p>",
        arqs: { "jogo.js": `function embaralhar(lista) {
  const copia = [...lista];
  // troque as cartas de lugar aqui

  return copia;
}

const nomes = MAPA.localidades.map(l => l.nome);
// pegue 10 nomes embaralhados e mostre cada um num <li> dentro de #sorteio
`, "mapa.js": MAPA_JS, "index.html": `<h1>Sorteio das rodadas</h1>
<ol id="sorteio"></ol>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; background: #f4f1ea; margin: 12px; }
h1 { color: #c9a227; text-transform: uppercase; }
li { font-weight: 700; padding: 2px 0; }` },
        edit: ["jogo.js"], ordemJS: ["mapa.js", "jogo.js"],
        desafio: { x: "<p>1. Complete <code>embaralhar</code> com o método de Fisher e Yates.<br>2. A função não pode mudar a lista original.<br>3. Mostre <b>10 nomes diferentes</b> na lista <code>#sorteio</code>.</p>",
          testes: [
            ["embaralhar devolve uma lista do mesmo tamanho, com os mesmos itens", () => { const r = embaralhar([1, 2, 3, 4, 5, 6, 7, 8]); return r.length === 8 && [...r].sort((a, b) => a - b).join() === "1,2,3,4,5,6,7,8"; }],
            ["A lista original não muda", () => { const o = [1, 2, 3, 4, 5]; embaralhar(o); return o.join() === "1,2,3,4,5"; }],
            ["A ordem muda de verdade (testamos 40 vezes)", () => { const prim = new Set(); for (let k = 0; k < 40; k++) prim.add(embaralhar([1, 2, 3, 4, 5])[0]); return prim.size >= 4; }],
            ["Todas as posições recebem itens diferentes", () => { const ult = new Set(); for (let k = 0; k < 40; k++) ult.add(embaralhar([1, 2, 3, 4, 5])[4]); return ult.size >= 4; }],
            ["A página mostra 10 nomes", d => d.querySelectorAll("#sorteio li").length === 10],
            ["Os 10 nomes são diferentes e existem no mapa", d => { const t = [...d.querySelectorAll("#sorteio li")].map(li => li.textContent.trim()); return new Set(t).size === 10 && t.every(n => MAPA.localidades.some(l => l.nome === n)); }]
          ], dica: "Copie o laço da lição para dentro da função. Para a lista na página, use um for...of com createElement(\"li\"), como no Palavras do Atlas." },
        solucao: { "jogo.js": JS_EMBARALHAR + `

const nomes = MAPA.localidades.map(l => l.nome);
const dez = embaralhar(nomes).slice(0, 10);
const ol = document.querySelector("#sorteio");
for (const nome of dez) {
  const li = document.createElement("li");
  li.textContent = nome;
  ol.appendChild(li);
}
` } },
      { t: "nota", tipo: "curio", titulo: "O baralho do jogo do Atlas", x: "<p>O Onde fica? vai além: ele <b>lembra</b> quais localidades já saíram nas partidas anteriores e só repete quando todas tiverem aparecido. Assim, quem joga várias vezes conhece o município inteiro. Para isso, ele guarda a lista no navegador, como você vai aprender na lição do ranking.</p>" },
      { t: "quiz", q: "O que faz <code>lista.slice(0, 10)</code>?", ops: ["Apaga os 10 primeiros itens", "Devolve um pedaço com os 10 primeiros itens", "Embaralha 10 itens"], certa: 1, exp: "slice recorta: devolve uma lista nova com os itens da posição 0 até antes da 10, sem mudar a original." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u3-l6", titulo: "A rodada: acertou ou errou?", minutos: 40,
    resumo: { aluno: "Junte tudo: pergunte uma localidade, confira o clique e conte os acertos.", prof: "Estado do jogo, funções com responsabilidades separadas, setTimeout e bloqueio de cliques." },
    objetivos: { aluno: ["Guardar o estado do jogo: rodada, acertos e fila", "Conferir se o clique foi no lugar certo", "Mostrar o acerto e o erro no mapa"],
                 prof: ["Representar o estado do jogo com variáveis", "Separar responsabilidades em funções (proxima, responder)", "Controlar o tempo entre rodadas com setTimeout e evitar cliques duplos"] },
    blocos: [
      { t: "img", src: "img/onde-erro.jpg", alt: "Rodada do jogo em que o jogador errou: a localidade clicada aparece em vermelho e a certa em amarelo claro, com a mensagem Errou", leg: "No jogo do Atlas, o erro fica vermelho e o lugar certo aparece, para você aprender." },
      { t: "h", x: "O estado do jogo" },
      { t: "txt", x: "<p>Um jogo precisa lembrar em que pé está. No Onde fica?, isso cabe em poucas variáveis:</p>" },
      { t: "tab", cab: ["Variável", "O que guarda"], linhas: [
        ["<code>fila</code>", "Os ids das 10 localidades sorteadas, na ordem das rodadas."],
        ["<code>rodada</code>", "Em que rodada estamos (começa em 0)."],
        ["<code>acertos</code>", "Quantas o jogador acertou."],
        ["<code>bloqueado</code>", "Verdadeiro enquanto mostramos o resultado: impede que um segundo clique conte."]] },
      { t: "h", x: "Duas funções, duas tarefas" },
      { t: "txt", x: "<p>O jogo tem duas funções principais. <code>proxima()</code> prepara a rodada: mostra o nome e a dica. <code>responder(id)</code> confere o clique. A localidade certa da rodada é <code>fila[rodada]</code>.</p>" },
      { t: "cod", lang: "js", x: `function responder(id) {
  if (bloqueado) return;      // já respondeu esta rodada
  bloqueado = true;
  const alvo = fila[rodada];  // o id certo desta rodada
  if (id === alvo) {
    // acertou: some 1, pinte de verde e avise
  } else {
    // errou: pinte o clicado de vermelho e o certo de amarelo
  }
  rodada++;
  setTimeout(proxima, 1500);  // espera 1,5 segundo e vai para a próxima
}` },
      { t: "txt", x: "<p><code>setTimeout(proxima, 1500)</code> quer dizer: <b>daqui a 1500 milésimos de segundo, chame a função proxima</b>. Esse tempinho deixa o jogador ver o resultado antes da pergunta seguinte.</p>" },
      { t: "nota", tipo: "atencao", titulo: "Sem balão no jogo!", x: "<p>Na lição 3, o <code>title</code> mostrava o nome da localidade com o mouse em cima. No jogo, isso entregaria a resposta! Por isso, o mapa daqui para a frente é desenhado sem ele.</p>" },
      { t: "pratica", id: "u3-p6", titulo: "Responder à rodada", xp: 50,
        inst: "<p>Quase tudo está pronto: o mapa, as peças ajudantes (<code>nomeDe</code> e <code>pintar</code>), o embaralhar, o estado e a função <code>proxima</code>. As dicas vêm do jogo do Atlas, no arquivo <code>dicas.js</code>. Falta a função <code>responder</code>. Role o <code>jogo.js</code> até o fim.</p>",
        arqs: { "jogo.js": JS_RODADA_INICIO + `
// escreva a função responder(id) aqui

proxima();
`, "dicas.js": DICAS_JS, "mapa.js": MAPA_JS, "index.html": HTML_RODADA, "estilo.css": CSS_JOGO },
        edit: ["jogo.js"], ordemJS: ["mapa.js", "dicas.js", "jogo.js"],
        desafio: { x: "<p>Escreva <code>responder(id)</code>:<br>1. Se o jogo estiver <code>bloqueado</code>, não faça nada. Senão, bloqueie.<br>2. Se <code>id</code> for igual a <code>fila[rodada]</code>: some 1 em <code>acertos</code>, pinte o alvo com <code>\"acerto\"</code> e escreva <b>Acertou!</b> em <code>retorno</code>.<br>3. Senão: pinte o clicado com <code>\"erro\"</code>, o alvo com <code>\"certa\"</code> e escreva <b>Errou! Você clicou em</b> e o nome da localidade clicada.<br>4. Some 1 na rodada, mostre os acertos em <code>placarAcertos</code> e chame <code>proxima</code> depois de 1,5 segundo.</p>",
          testes: [
            ["Clicar no lugar certo soma um acerto", d => { bloqueado = false; const a = acertos; d.querySelector('#mapa [data-id="' + fila[rodada] + '"]').dispatchEvent(new MouseEvent("click", { bubbles: true })); return acertos === a + 1 && /Acertou/.test(retorno.textContent); }],
            ["O lugar certo fica verde", d => d.querySelectorAll("#mapa .acerto").length >= 1],
            ["Clicar errado mostra o nome do lugar clicado", d => { bloqueado = false; const alvo = fila[rodada]; const outro = MAPA.localidades.map(l => String(l.id)).find(x => x !== alvo); const a = acertos; d.querySelector('#mapa [data-id="' + outro + '"]').dispatchEvent(new MouseEvent("click", { bubbles: true })); return acertos === a && retorno.textContent.includes(nomeDe(outro)) && /Errou/.test(retorno.textContent); }],
            ["No erro, o lugar certo fica amarelo", d => d.querySelectorAll("#mapa .certa").length >= 1],
            ["A rodada avança", () => rodada === 2],
            ["Dois cliques seguidos contam uma vez só", d => { bloqueado = false; const a = acertos; d.querySelector('#mapa [data-id="' + fila[rodada] + '"]').dispatchEvent(new MouseEvent("click", { bubbles: true })); d.querySelector('#mapa [data-id="' + fila[rodada] + '"]').dispatchEvent(new MouseEvent("click", { bubbles: true })); return acertos === a + 1; }],
            ["O placar mostra os acertos", d => d.querySelector("#acertos").textContent.trim() === String(acertos)]
          ], dica: "Siga o molde da lição. Para o texto do erro: retorno.textContent = \"Errou! Você clicou em \" + nomeDe(id) + \".\";" },
        solucao: { "jogo.js": JS_RODADA_INICIO + `
` + JS_RESPONDER + `

proxima();
` } },
      { t: "quiz", q: "Para que serve a variável <code>bloqueado</code>?", ops: ["Para impedir que o mapa seja desenhado", "Para que um segundo clique na mesma rodada não conte", "Para esconder a dica"], certa: 1, exp: "Enquanto o resultado aparece na tela, bloqueado fica verdadeiro. Assim, se o jogador clicar de novo, nada acontece." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u3-l7", titulo: "Cronômetro e telas", minutos: 40,
    resumo: { aluno: "Ligue um cronômetro e organize o jogo em telas: início, jogo e fim.", prof: "setInterval, clearInterval, Date.now, formatação com %, padStart e o atributo hidden." },
    objetivos: { aluno: ["Contar o tempo da partida", "Mostrar o tempo como minutos:segundos", "Trocar de tela no começo e no fim"],
                 prof: ["Usar temporizadores periódicos e interrompê-los", "Medir intervalos com Date.now", "Formatar tempo com divisão inteira, resto e padStart", "Organizar a interface em telas com hidden"] },
    blocos: [
      { t: "h", x: "Que horas são?" },
      { t: "txt", x: "<p><code>Date.now()</code> devolve a hora exata, em milésimos de segundo. Para saber quanto tempo passou, guarde a hora do começo e faça uma subtração:</p>" },
      { t: "cod", lang: "js", x: `const inicio = Date.now();              // guarda a hora do começo
// ... o jogo acontece ...
const segundos = (Date.now() - inicio) / 1000;  // quanto tempo passou` },
      { t: "h", x: "Um relógio que bate sozinho" },
      { t: "txt", x: "<p>O <code>setTimeout</code> chama uma função <b>uma vez</b>. O <code>setInterval</code> chama <b>de novo e de novo</b>, como um relógio. Ele devolve um número, que guardamos para poder desligar o relógio depois com <code>clearInterval</code>.</p>" },
      { t: "cod", lang: "js", x: `relogio = setInterval(function () {
  tempo.textContent = fmt((Date.now() - inicio) / 1000);
}, 250);                    // a cada 250 milésimos (4 vezes por segundo)

clearInterval(relogio);     // para o relógio` },
      { t: "h", x: "De segundos para 1:05" },
      { t: "txt", x: "<p>Para escrever 65 segundos como <b>1:05</b>: os minutos são a divisão por 60 sem a parte quebrada (<code>Math.floor(65 / 60)</code> dá 1); os segundos são o <b>resto</b> da divisão (<code>65 % 60</code> dá 5). Por fim, <code>padStart(2, \"0\")</code> completa com zero à esquerda: \"5\" vira \"05\".</p>" },
      { t: "h", x: "Telas" },
      { t: "txt", x: "<p>O jogo agora tem três telas: <code>#tela-inicio</code>, <code>#tela-jogo</code> e <code>#tela-fim</code>. Só uma aparece de cada vez. Para esconder, use <code>tela.hidden = true</code>; para mostrar, <code>tela.hidden = false</code>.</p>" },
      { t: "pratica", id: "u3-p7", titulo: "Contra o relógio", xp: 50,
        inst: "<p>O jogo da lição anterior agora tem telas. Escreva no fim do <code>jogo.js</code> as funções <code>fmt</code>, <code>comecar</code> e <code>terminar</code>. Depois, digite um apelido e jogue!</p>",
        arqs: { "jogo.js": JS_TELAS + `
// 1. fmt(seg): devolve o tempo como minutos:segundos (65 vira "1:05")

// 2. comecar(): troca para a tela do jogo, sorteia a fila, zera o placar,
//    guarda a hora do começo, liga o relógio e chama proxima()

// 3. terminar(): desliga o relógio, mostra a tela do fim, os acertos e o tempo
`, "dicas.js": DICAS_JS, "mapa.js": MAPA_JS, "index.html": HTML_COMPLETO, "estilo.css": CSS_JOGO },
        edit: ["jogo.js"], ordemJS: ["mapa.js", "dicas.js", "jogo.js"],
        desafio: { x: "<p>1. <code>fmt(65)</code> devolve <b>\"1:05\"</b>, <code>fmt(5)</code> devolve <b>\"0:05\"</b> e <code>fmt(600.7)</code> devolve <b>\"10:00\"</b>.<br>2. O botão Jogar esconde a tela de início, mostra a do jogo e liga o relógio (guarde-o em <code>relogio</code> e a hora do começo em <code>inicio</code>).<br>3. <code>terminar()</code> desliga o relógio, mostra a tela do fim e escreve os acertos em <code>#r-acertos</code> e o tempo em <code>#r-tempo</code>.</p>",
          testes: [
            ["fmt(65) dá 1:05", () => fmt(65) === "1:05"],
            ["fmt(5) dá 0:05", () => fmt(5) === "0:05"],
            ["fmt(600.7) dá 10:00", () => fmt(600.7) === "10:00"],
            ["Jogar troca para a tela do jogo", d => { d.querySelector("#btn-jogar").click(); return d.querySelector("#tela-inicio").hidden && !d.querySelector("#tela-jogo").hidden && d.querySelector("#pergunta").textContent.length > 1; }],
            ["O relógio foi ligado", () => inicio > 0 && relogio !== null],
            ["terminar mostra a tela do fim com os acertos", d => { acertos = 7; terminar(); return !d.querySelector("#tela-fim").hidden && d.querySelector("#tela-jogo").hidden && d.querySelector("#r-acertos").textContent.trim() === "7"; }],
            ["O tempo aparece como minutos:segundos", d => /^\d+:\d\d$/.test(d.querySelector("#r-tempo").textContent.trim())],
            ["terminar desliga o relógio", (d, s) => /clearInterval\(\s*relogio\s*\)/.test(s.js.split("function terminar")[1] || "")]
          ], dica: "Comece pela fmt, com Math.floor, % e padStart, como na lição. Para comecar, olhe a lista de tarefas escrita no comentário: cada linha vira uma ou duas linhas de código." },
        solucao: { "jogo.js": JS_TELAS + "\n" + JS_TEMPO_SOL + "\n" } },
      { t: "img", src: "img/onde-fim.jpg", alt: "Tela de fim de jogo do Onde fica?, com 9 acertos em 27,3 segundos, a lista das localidades e o ranking", leg: "A tela de fim do jogo do Atlas: resultado, tempo, a lista do que você acertou e o ranking." },
      { t: "quiz", q: "Quanto dá <code>130 % 60</code>?", ops: ["2", "10", "70"], certa: 1, exp: "130 dividido por 60 dá 2 e sobram 10. O % devolve o que sobra: 10. Por isso 130 segundos viram 2:10." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u3-l8", titulo: "O ranking", minutos: 45,
    resumo: { aluno: "Guarde as partidas no navegador e mostre os 5 melhores.", prof: "localStorage, JSON.stringify e JSON.parse, sort com dois critérios; ranking on-line com banco de dados (conceito)." },
    objetivos: { aluno: ["Guardar informações que não somem ao recarregar", "Ordenar por acertos e, no empate, por tempo", "Mostrar os 5 melhores"],
                 prof: ["Persistir dados no navegador com localStorage", "Serializar objetos com JSON", "Ordenar com função de comparação e critério de desempate", "Diferenciar armazenamento local e banco de dados on-line"] },
    blocos: [
      { t: "h", x: "Uma gaveta no navegador" },
      { t: "txt", x: "<p>As variáveis somem quando a página recarrega. Para guardar o ranking, usamos o <code>localStorage</code>: uma gaveta do navegador que guarda textos, mesmo depois de fechar a página. É o mesmo lugar onde este curso guarda os seus pontos!</p>" },
      { t: "cod", lang: "js", x: `localStorage.setItem("chave", "um texto");   // guarda
localStorage.getItem("chave");               // lê: "um texto"` },
      { t: "txt", x: "<p>A gaveta só guarda <b>texto</b>. Para guardar uma lista de partidas, transformamos a lista em texto com <code>JSON.stringify</code> e, na hora de ler, de volta em lista com <code>JSON.parse</code>.</p>" },
      { t: "cod", lang: "js", x: `const partidas = [{ nome: "Ana", acertos: 9, tempo: 27.3 }];
localStorage.setItem("ranking_ondefica", JSON.stringify(partidas));
const lidas = JSON.parse(localStorage.getItem("ranking_ondefica") || "[]");` },
      { t: "h", x: "Quem ganha?" },
      { t: "txt", x: "<p>No Onde fica?, vence quem acerta mais. No empate, vence quem foi mais rápido. O <code>sort</code> recebe uma função que compara duas partidas, <code>a</code> e <code>b</code>: se ela devolver um número negativo, <code>a</code> vem antes; se positivo, <code>b</code> vem antes.</p>" },
      { t: "cod", lang: "js", x: `lista.sort(function (a, b) {
  if (b.acertos !== a.acertos) return b.acertos - a.acertos; // mais acertos primeiro
  return a.tempo - b.tempo;                                  // empate: menos tempo primeiro
});` },
      { t: "pratica", id: "u3-p8", titulo: "Pódio de Cachoeiras", xp: 55,
        inst: "<p>O jogo já chama <code>salvarPartida</code> e <code>mostrarRanking</code> no fim. Escreva essas funções e a <code>ordenar</code>, no fim do <code>jogo.js</code>. Depois, jogue algumas vezes com apelidos diferentes.</p>",
        arqs: { "jogo.js": JS_TELAS + "\n" + JS_FMT_COMECAR + `

` + JS_TERMINAR_RANKING + `

// O ranking fica guardado neste navegador
const CHAVE = "ranking_ondefica";
function lerRanking() {
  return JSON.parse(localStorage.getItem(CHAVE) || "[]");
}

// 1. ordenar(lista): mais acertos primeiro; no empate, menos tempo

// 2. salvarPartida(partida): lê a lista, acrescenta a partida e guarda de volta

// 3. mostrarRanking(): mostra as 5 melhores partidas em <li> dentro de #ranking
`, "dicas.js": DICAS_JS, "mapa.js": MAPA_JS, "index.html": HTML_COMPLETO, "estilo.css": CSS_JOGO },
        edit: ["jogo.js"], ordemJS: ["mapa.js", "dicas.js", "jogo.js"],
        desafio: { x: "<p>1. <code>ordenar</code> coloca mais acertos primeiro e, no empate, menos tempo primeiro.<br>2. <code>salvarPartida</code> acrescenta a partida à lista guardada (use <code>lerRanking</code>, <code>push</code> e <code>setItem</code> com <code>JSON.stringify</code>).<br>3. <code>mostrarRanking</code> mostra no máximo <b>5</b> partidas, da melhor para a pior, cada uma num <code>&lt;li&gt;</code> com o nome, os acertos e o tempo.</p>",
          testes: [
            ["ordenar põe mais acertos primeiro", () => ordenar([{ nome: "A", acertos: 7, tempo: 30 }, { nome: "B", acertos: 9, tempo: 50 }])[0].nome === "B"],
            ["No empate, ganha quem foi mais rápido", () => ordenar([{ nome: "B", acertos: 9, tempo: 50 }, { nome: "C", acertos: 9, tempo: 40 }, { nome: "A", acertos: 7, tempo: 10 }]).map(p => p.nome).join() === "C,B,A"],
            ["salvarPartida guarda uma partida a mais", () => { const n = lerRanking().length; salvarPartida({ nome: "Teste", acertos: 5, tempo: 60 }); return lerRanking().length === n + 1 && lerRanking().some(p => p.nome === "Teste"); }],
            ["mostrarRanking mostra no máximo 5", d => { localStorage.removeItem(CHAVE); [[3, 20], [8, 40], [8, 35], [6, 10], [9, 90], [2, 5], [10, 70]].forEach(([a, t], k) => salvarPartida({ nome: "J" + k, acertos: a, tempo: t })); mostrarRanking(); return d.querySelectorAll("#ranking li").length === 5; }],
            ["O primeiro do ranking é o melhor", d => { const li = d.querySelector("#ranking li"); return li && li.textContent.includes("J6") && li.textContent.includes("10"); }],
            ["O fim do jogo salva a partida", d => { const n = lerRanking().length; d.querySelector("#nome").value = "Lontrilha"; acertos = 4; terminar(); return lerRanking().length === n + 1 && d.querySelector("#ranking").textContent.length > 0; }]
          ], dica: "Use o exemplo do sort desta lição dentro de ordenar, com return lista.sort(...). Em mostrarRanking, faça um for...of na lista recortada com slice(0, 5)." },
        solucao: { "jogo.js": JS_TELAS + "\n" + JS_FMT_COMECAR + "\n\n" + JS_TERMINAR_RANKING + "\n\n" + JS_RANKING_SOL + "\n" } },
      { t: "h", x: "E o ranking da internet?" },
      { t: "txt", x: "<p>O ranking que você fez só vale <b>neste computador</b>. No jogo do Atlas, o ranking é o mesmo para todo mundo, em qualquer lugar. Para isso, as partidas vão para um <b>banco de dados na internet</b>, o Firebase, do Google. O jeito de salvar é parecido com o seu: em vez de <code>localStorage.setItem</code>, o jogo manda a partida para uma \"coleção\" do banco de dados.</p>" },
      { t: "cod", lang: "js", rot: "js/ranking.js do Onde fica? (trecho)", x: `await addDoc(collection(db, "ranking_localidades"), {
  nome: reg.nome, turma: reg.turma, acertos: reg.acertos,
  total: reg.total, tempo: reg.tempo, escala: reg.escala
});` },
      { t: "nota", tipo: "atencao", titulo: "Banco de dados exige cuidado", x: "<p>Um banco de dados on-line precisa de <b>regras de segurança</b>, para ninguém apagar o ranking dos outros, e de alguém que cuide dos nomes impróprios. Por isso, comece sempre com o ranking local.</p>" },
      { t: "quiz", q: "Por que usamos <code>JSON.stringify</code> antes de guardar o ranking?", ops: ["Porque o localStorage só guarda texto", "Para ordenar a lista", "Para deixar o jogo mais rápido"], certa: 0, exp: "A gaveta do navegador só guarda texto. JSON.stringify transforma a lista em texto, e JSON.parse faz o caminho de volta." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u3-l9", titulo: "Projeto: o seu Onde fica?", minutos: 90,
    resumo: { aluno: "Faça o seu jogo de mapa, com as dicas escritas por você.", prof: "Projeto autoral: escrita de dicas (pistas geográficas, históricas ou de outra área), personalização e publicação." },
    objetivos: { aluno: ["Escrever as dicas do seu jogo", "Escolher o nome, as cores e o número de rodadas", "Publicar o jogo na internet"],
                 prof: ["Produzir pistas de localização (texto descritivo com referências espaciais)", "Configurar o jogo por meio de dados e constantes", "Publicar no GitHub Pages"] },
    blocos: [
      { t: "h", x: "O jogo agora é seu" },
      { t: "txt", x: "<p>No topo do <code>jogo.js</code> ficam as <b>dicas</b>. Só as localidades que têm dica entram no jogo. Escolha um jeito de dar dicas: pela posição no mapa (\"faço limite com Teresópolis\"), pela história, pela natureza, pela economia, ou misturando tudo. Pesquise no Atlas e converse com quem mora em cada lugar. Uma boa dica ajuda sem entregar a resposta.</p>" },
      { t: "tab", cab: ["O seu jogo precisa ter", "Onde mexer"], linhas: [
        ["Um nome novo", "jogo.js, constante <code>TITULO</code>"],
        ["Pelo menos 8 dicas, escritas por você, com nomes iguais aos do mapa", "jogo.js, objeto <code>DICAS</code>"],
        ["De 5 a 15 rodadas, e nunca mais rodadas do que dicas", "jogo.js, constante <code>RODADAS</code>"],
        ["Uma cor nova no título", "estilo.css (troque o #c9a227)"],
        ["O jogo funcionando, com ranking", "já está pronto!"]] },
      { t: "nota", tipo: "dica", titulo: "Os nomes do mapa", x: "<p>Abra o arquivo <code>mapa.js</code> e procure os nomes (Ctrl + F ajuda). Eles precisam ser escritos exatamente iguais, com acentos e maiúsculas, como <b>Belém de Tauá</b> ou <b>Serra Queimada</b>.</p>" },
      { t: "pratica", id: "u3-p9", titulo: "Projeto: meu Onde fica?", xp: 80,
        inst: "<p>O jogo completo está aqui. Transforme-o no seu jogo. Para mostrar o <code>TITULO</code> na página, já existe uma linha pronta no começo do código do jogo.</p>",
        arqs: { "jogo.js": JOGO_PROJETO, "mapa.js": MAPA_JS, "index.html": HTML_COMPLETO, "estilo.css": CSS_JOGO },
        edit: ["jogo.js", "estilo.css"], ordemJS: ["mapa.js", "jogo.js"],
        desafio: { x: "<p>Cumpra todos os itens da tabela acima e clique em <b>Verificar</b>.</p>",
          testes: [
            ["O jogo tem um nome novo", d => TITULO.trim().length > 2 && !/^onde fica\??$/i.test(TITULO.trim()) && d.querySelector("h1").textContent === TITULO],
            ["Pelo menos 8 dicas", () => Object.keys(DICAS).length >= 8],
            ["Todas as dicas usam nomes que existem no mapa", () => Object.keys(DICAS).every(n => MAPA.localidades.some(l => l.nome === n))],
            ["Todas as dicas têm pelo menos 25 letras", () => Object.values(DICAS).every(t => String(t).trim().length >= 25)],
            ["De 5 a 15 rodadas, sem passar do número de dicas", () => RODADAS >= 5 && RODADAS <= 15 && RODADAS <= Object.keys(DICAS).length],
            ["Uma cor nova no título", (d, s) => { const m = s.css.match(/h1\s*\{[^}]*color:\s*([^;]+);/); return !!m && !/#c9a227/i.test(m[1]); }],
            ["O jogo funciona: jogar e acertar", d => { d.querySelector("#btn-jogar").click(); bloqueado = false; const a = acertos; d.querySelector('#mapa [data-id="' + fila[rodada] + '"]').dispatchEvent(new MouseEvent("click", { bubbles: true })); return acertos === a + 1 && fila.every(id => DICAS[nomeDe(id)]); }],
            ["O fim do jogo mostra o ranking", d => { terminar(); return !d.querySelector("#tela-fim").hidden && d.querySelectorAll("#ranking li").length >= 1; }]
          ], dica: "Para escrever uma dica nova, copie uma linha inteira (do nome até a vírgula) e troque o nome e o texto. Não esqueça a vírgula no fim de cada linha, menos na última." },
        solucao: { "jogo.js": JOGO_PROJETO
            .replace('const TITULO = "Onde fica?";', 'const TITULO = "Desafio das localidades";')
            .replace("const RODADAS = 3;", "const RODADAS = 6;")
            .replace(`  "Japuíba": "Fui a sede do município até os anos 1920 e tenho uma igreja de 1732, cercada de palmeiras."`, `  "Japuíba": "Fui a sede do município até os anos 1920 e tenho uma igreja de 1732, cercada de palmeiras.",
  "Agrobrasil": "Fui um assentamento da reforma agrária e, depois, meus lotes viraram chácaras. Fico no extremo sul, no limite com Itaboraí, Tanguá e Rio Bonito.",
  "Anil": "Fico no oeste do município, no limite com Teresópolis. Tenho um poço com o meu nome, que é também o nome de uma cor.",
  "Serra Queimada": "Recebi um assentamento do Banco da Terra e faço limite com Teresópolis, no noroeste.",
  "Funchal": "Em 1961, recebi imigrantes vindos direto do Japão. Tenho uma escola rural polo.",
  "Belém de Tauá": "Tenho o nome de uma cidade bíblica. Faço limite com Maraporã, Nova Ribeira e Três Manilhas."`),
          "estilo.css": CSS_JOGO.replace("h1 { color: #c9a227;", "h1 { color: #2f6f9f;") } },
      { t: "nota", tipo: "curio", titulo: "Desafio extra: um mapa todo seu", x: "<p>Quer ir além? Troque o mapa! Desenhe a planta da sua escola, do seu bairro ou de um lugar inventado com paths, como na lição 2, e escreva uma lista no mesmo formato do <code>MAPA</code>: <code>{ id, nome, d }</code> para cada parte. O jogo funciona igual, com qualquer mapa.</p>" },
      { t: "h", x: "Publique o seu jogo" },
      { t: "txt", x: "<p>Siga o passo a passo da <a href=\"#u1-l10\">Unidade 1, lição 10</a>, com quatro arquivos: <code>index.html</code>, <code>estilo.css</code>, <code>mapa.js</code> e <code>jogo.js</code>. No <code>index.html</code> publicado, acrescente no fim do <code>&lt;head&gt;</code> a linha <code>&lt;link rel=\"stylesheet\" href=\"estilo.css\"&gt;</code> e, antes do <code>&lt;/body&gt;</code>, as duas linhas abaixo, nesta ordem:</p><pre><code>&lt;script src=\"mapa.js\"&gt;&lt;/script&gt;\n&lt;script src=\"jogo.js\"&gt;&lt;/script&gt;</code></pre>" },
      { t: "meucod", pid: "u3-p9", arqs: { "index.html": HTML_COMPLETO, "estilo.css": CSS_JOGO, "jogo.js": JOGO_PROJETO } },
      { t: "nota", tipo: "atencao", titulo: "E o mapa.js?", x: "<p>Abra a aba <code>mapa.js</code> da prática acima, clique no editor, aperte Ctrl + A para selecionar tudo e Ctrl + C para copiar. Cole num arquivo novo chamado <code>mapa.js</code>.</p>" },
      { t: "conf", id: "u3-publicou", x: "Publiquei o meu jogo de mapa", xp: 40 },
      { t: "nota", tipo: "curio", titulo: "O que o jogo do Atlas tem a mais", x: "<p>O Onde fica? tem quatro escalas (Cachoeiras, estado do RJ, Brasil e mundo), zoom com a roda do mouse e com dois dedos, os nomes que aparecem no mapa depois de cada rodada, um minimapa de localização e o ranking on-line. Todas essas partes usam as ideias que você aprendeu: SVG, viewBox, eventos, listas e tempo.</p>" }
    ] }
  ]
});
}
