import { AppLanguage, Technique, TechniqueArtKind } from '../../types/cultivation';
import { CoreType } from '../cores/types';
import {
  ElementId,
  getLocalizedElementName,
  resolveAttackElementFromText
} from '../stats/elements';
import { getArtKindLabel, getCoreLabel, normalizeTechnique } from './techniqueSystem';

export interface TechniqueQuizQuestion {
  id: string;
  techId: string;
  techName: string;
  element: ElementId;
  coreType: CoreType;
  artKind: TechniqueArtKind;
  targetLayer: number;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface QuestionTemplate {
  id: string;
  vi: { q: string; truth: string; wrong: [string, string, string]; note: string };
  en: { q: string; truth: string; wrong: [string, string, string]; note: string };
  de: { q: string; truth: string; wrong: [string, string, string]; note: string };
}

const ELEMENT_QUESTIONS: Partial<Record<ElementId, QuestionTemplate[]>> = {
  FIRE: [
    {
      id: 'el_fire_1',
      vi: {
        q: 'Khi dẫn Hỏa linh lực vận chuyển qua tâm mạch, nguyên tắc cốt lõi là gì?',
        truth: 'Tiết chế hỏa tính ôn hòa, không để nhiệt khí bùng cháy đốt kinh mạch',
        wrong: [
          'Dồn toàn bộ hỏa lực đột kích một điểm khi chưa khai thông mạch',
          'Nín thở cắt hoàn toàn khí huyết để ép ngọn lửa tự tắt',
          'Bỏ qua bước điều tức rồi ép tâm hỏa xông thẳng vào thức hải'
        ],
        note: 'Hỏa tính cương mãnh, phải dẫn lưu có nhịp mới không sinh hỏa độc.'
      },
      en: {
        q: 'When circulating Fire Qi through the heart meridian, what is the core principle?',
        truth: 'Temper the flame steadily so excessive heat never scorches the meridians',
        wrong: [
          'Blast all fire energy into a single blocked meridian at once',
          'Hold breath completely to cut blood flow and snuff the flame',
          'Skip breathing rhythm and force heart fire straight into the mind sea'
        ],
        note: 'Fire is fierce; steady rhythm prevents fire-toxin backlash.'
      },
      de: {
        q: 'Was ist das Grundprinzip beim Leiten von Feuer-Qi durch den Herzmeridian?',
        truth: 'Die Hitze gleichmäßig zügeln, damit die Meridiane nicht versengen',
        wrong: [
          'Die gesamte Feuerkraft auf einen blockierten Punkt konzentrieren',
          'Den Atem vollständig anhalten und den Blutfluss kappen',
          'Atemrhythmus überspringen und Herzfeuer ins Bewusstsein pressen'
        ],
        note: 'Feuer verlangt maßvolle Kontrolle gegen Feuergift.'
      }
    }
  ],
  WATER: [
    {
      id: 'el_water_1',
      vi: {
        q: 'Đặc tính nào giúp Thủy hệ công pháp hóa giải kình lực mạnh từ đối thủ?',
        truth: 'Nhu hòa uyển chuyển, mượn dòng chảy liên miên để phân tán xung lực',
        wrong: [
          'Đông cứng toàn bộ kinh mạch thành tường giòn chịu đòn trực diện',
          'Phóng ngược toàn bộ chân nguyên ra ngoài để tự hao kiệt trước',
          'Đứng yên bất động không dẫn lưu linh khí trong cơ thể'
        ],
        note: 'Thượng thiện nhược thủy — mềm mại mà miên man hóa giải cương lực.'
      },
      en: {
        q: 'Which trait lets Water arts neutralize a rival’s crushing strike?',
        truth: 'Supple continuity that guides and disperses impact force along a current',
        wrong: [
          'Freezing every meridian brittle to absorb blows head-on',
          'Expelling all Qi outward blindly before the strike lands',
          'Standing completely stiff with zero internal Qi circulation'
        ],
        note: 'Flowing water yields and redirects brute force effortlessly.'
      },
      de: {
        q: 'Welche Eigenschaft lässt Wasserkünste harte Schläge neutralisieren?',
        truth: 'Geschmeidiger Fluss, der die Aufprallkraft umlenkt und zerstreut',
        wrong: [
          'Alle Meridiane spröde einfrieren und frontal blocken',
          'Alles Qi vorzeitig ungezielt nach außen entladen',
          'Starr verharren ohne innere Zirkulation'
        ],
        note: 'Fließendes Wasser leitet rohe Kraft sanft um.'
      }
    }
  ],
  EARTH: [
    {
      id: 'el_earth_1',
      vi: {
        q: 'Muốn phát huy sức phòng ngự trầm ổn của Thổ hệ, tu sĩ phải ưu tiên điều gì?',
        truth: 'Trầm khí hạ đan điền, giữ trọng tâm vững chãi nối liền địa mạch',
        wrong: [
          'Phân tán linh khí lên đỉnh đầu làm chân tay lơ lửng mất gốc',
          'Đánh đổi toàn bộ sức bền lấy tốc độ xuất chiêu rời rạc',
          'Thả lỏng hoàn toàn hộ thể linh quang ngay trước khoảnh khắc chịu đòn'
        ],
        note: 'Thổ hậu tái vật — gốc vững thì không lực nào lay chuyển.'
      },
      en: {
        q: 'To maximize Earth-element steadfast defense, what comes first?',
        truth: 'Sink Qi into the lower Dantian and anchor balance to the ground',
        wrong: [
          'Float all Qi upward into the crown, losing footing',
          'Trade away all stability for erratic frantic strikes',
          'Drop protective Qi completely right before impact'
        ],
        note: 'Deep roots make Earth defense unshakable.'
      },
      de: {
        q: 'Was hat Vorrang, um die beständige Verteidigung der Erde zu stärken?',
        truth: 'Qi ins untere Dantian senken und den Stand fest verwurzeln',
        wrong: [
          'Alles Qi in den Scheitel ziehen und den Halt verlieren',
          'Jegliche Stabilität für hektische Schläge aufgeben',
          'Schutz-Qi kurz vor dem Treffer komplett fallen lassen'
        ],
        note: 'Tiefe Verwurzelung macht die Erdverteidigung unerschütterlich.'
      }
    }
  ],
  WIND: [
    {
      id: 'el_wind_1',
      vi: {
        q: 'Điểm mấu chốt khi vận hành Phong hệ để tăng tốc độ và độ biến ảo là gì?',
        truth: 'Thuận thế luồng khí, chuyển hướng nhẹ nhàng không để khí bị nghẽn gấp',
        wrong: [
          'Khóa cứng khớp gối và bẻ gãy quỹ đạo di chuyển bằng sức thô',
          'Tụ toàn bộ chân nguyên nặng trịch ở gót chân khi cần né đòn',
          'Ép phổi ngừng trao đổi khí trong suốt chiêu thức liên hoàn'
        ],
        note: 'Gió vô hình vô tướng, thuận mạch mới đạt cực tốc.'
      },
      en: {
        q: 'What is key to unlocking speed and elusiveness in Wind arts?',
        truth: 'Ride airflow smoothly and pivot without jarring Qi bottlenecks',
        wrong: [
          'Lock the knees rigid and force blunt angular turns',
          'Weight all Qi heavily into the heels when dodging',
          'Stop breathing throughout an entire rapid combo'
        ],
        note: 'Wind reaches peak speed through effortless continuity.'
      },
      de: {
        q: 'Was ist entscheidend für Tempo und Wendigkeit in Windkünsten?',
        truth: 'Mit dem Luftstrom fließen und geschmeidig ohne Qi-Stau drehen',
        wrong: [
          'Knie starr blockieren und abrupte Richtungswechsel erzwingen',
          'Alles Qi schwer in die Fersen senken beim Ausweichen',
          'Während einer ganzen Kombo den Atem anhalten'
        ],
        note: 'Geschmeidigkeit verleiht dem Wind höchste Geschwindigkeit.'
      }
    }
  ],
  LIGHTNING: [
    {
      id: 'el_lightning_1',
      vi: {
        q: 'Trong Lôi hệ công pháp, làm sao tránh tự làm tê liệt kinh mạch khi tụ điện quang?',
        truth: 'Dẫn Lôi theo vòng xoáy khép kín, xả dư áp đúng nhịp ngay sau chiêu thức',
        wrong: [
          'Tích tụ vô hạn lôi lực trong tim mạch mà không tạo lối thoát',
          'Để lôi khí va chạm tán loạn qua toàn bộ dây thần kinh',
          'Trộn tạp chất vào đan điền để cản tốc độ truyền dẫn'
        ],
        note: 'Lôi đình chí cương, có thu có xả mới điều khiển được thiên uy.'
      },
      en: {
        q: 'How do Lightning practitioners avoid paralyzing their own meridians?',
        truth: 'Channel arcs along a closed spiral and ground excess charge after casting',
        wrong: [
          'Trap unlimited lightning inside the heart with no exit path',
          'Let scattered sparks ricochet wildly across every nerve',
          'Fill the Dantian with impurities to slow conduction'
        ],
        note: 'Lightning demands both clean conduction and rhythmic discharge.'
      },
      de: {
        q: 'Wie vermeiden Blitz-Kultivierer eine Selbstlähmung der Meridiane?',
        truth: 'Entladungen in geschlossener Spirale führen und Überschuss erden',
        wrong: [
          'Unbegrenzt Blitzkraft ohne Ausgang im Herzen stauen',
          'Funken wahllos durch alle Nervenbahnen jagen',
          'Verunreinigungen ins Dantian lassen, um den Fluss zu bremsen'
        ],
        note: 'Blitze brauchen klare Bahnen und kontrollierte Entladung.'
      }
    }
  ],
  YIN: [
    {
      id: 'el_yin_1',
      vi: {
        q: 'Nguyên tắc giữ cân bằng khi tu luyện Âm hệ công pháp là gì?',
        truth: 'Thu liễm tĩnh lặng nhưng vẫn lưu một tia sinh cơ ấm áp để không đoản mạch',
        wrong: [
          'Đóng băng triệt để dương khí đến mức kinh mạch chết lặng',
          'Cưỡng ép vận hành vào giữa trưa nắng gắt bằng tâm thế nóng nảy',
          'Tự ý đánh tan thần thức để chìm sâu vào âm khí vô định'
        ],
        note: 'Trong Âm có Dương mới trường tồn bất diệt.'
      },
      en: {
        q: 'What keeps Yin cultivation balanced and safe?',
        truth: 'Maintain calm stillness while preserving a spark of warm vitality',
        wrong: [
          'Extinguish all Yang warmth until meridians go lifeless',
          'Force reckless practice under harsh fury and agitation',
          'Dissolve divine awareness completely into aimless Yin mist'
        ],
        note: 'True Yin endures because a seed of Yang remains within it.'
      },
      de: {
        q: 'Was hält Yin-Kultivierung im sicheren Gleichgewicht?',
        truth: 'Stille wahren, aber einen warmen Lebensfunken bewahren',
        wrong: [
          'Alle Yang-Wärme löschen, bis die Meridiane erstarren',
          'Unbeherrscht mit aufbrausendem Gemüt erzwingen',
          'Das Bewusstsein völlig im ziellosen Yin-Nebel auflösen'
        ],
        note: 'Ein Keim Yang schützt wahres Yin vor Erstarrung.'
      }
    }
  ],
  YANG: [
    {
      id: 'el_yang_1',
      vi: {
        q: 'Khi vận chuyển Dương hệ cương liệt ở tầng cao, sai lầm nguy hiểm nhất là gì?',
        truth: 'Chỉ biết tiến công thiêu đốt mà không chịu thu liễm dưỡng âm hồi phục',
        wrong: [
          'Điều hòa hơi thở đều đặn sau mỗi chu thiên vận khí',
          'Giữ tâm trí sáng suốt để kiểm soát biên độ dương hỏa',
          'Kết hợp điều tức nghỉ ngơi giữa các đợt luyện tập lớn'
        ],
        note: 'Cương cực tắc chiết — Dương mạnh càng cần tĩnh tâm điều dưỡng.'
      },
      en: {
        q: 'What is the deadliest mistake in high-tier Yang cultivation?',
        truth: 'Burning forward endlessly without drawing back to nourish recovery',
        wrong: [
          'Regulating breath steadily after each circulation cycle',
          'Keeping a clear mind to control fiery intensity',
          'Resting between heavy training cycles to restore balance'
        ],
        note: 'Unchecked Yang snaps from brittleness; recovery sustains power.'
      },
      de: {
        q: 'Was ist der gefährlichste Fehler in hoher Yang-Kultivierung?',
        truth: 'Endlos voranstürmen ohne Rückzug zur Erholung und Pflege',
        wrong: [
          'Den Atem nach jedem Zyklus gleichmäßig beruhigen',
          'Mit klarem Geist die Hitze genau dosieren',
          'Zwischen harten Einheiten ausreichend rasten'
        ],
        note: 'Ungezügeltes Yang bricht; Erholung bewahrt die Stärke.'
      }
    }
  ],
  ICE: [
    {
      id: 'el_ice_1',
      vi: {
        q: 'Công pháp hệ Băng/Hàn kết hợp Thủy và Phong tạo uy lực đóng băng bằng cách nào?',
        truth: 'Dẫn hàn khí thấm sâu đều đặn trước khi khóa chặt luồng nhiệt của đối phương',
        wrong: [
          'Làm nóng cơ thể mình lên cực điểm để thay thế băng khí',
          'Chặn đứng khí phong khiến hàn ý chỉ tụ chết một góc',
          'Tự gây thương tích để làm băng khí rò rỉ ra ngoài da'
        ],
        note: 'Phong trợ Thủy hàn, thấm sâu rồi mới ngưng kết thành băng.'
      },
      en: {
        q: 'How do Ice arts combine Water and Wind to freeze a target effectively?',
        truth: 'Spread chill deeply along wind currents before locking the target’s heat',
        wrong: [
          'Overheat one’s own blood to substitute for frost Qi',
          'Block airflow entirely so chill stagnates in one spot',
          'Harm one’s skin so frost energy leaks uncontrollably'
        ],
        note: 'Wind carries cold inward before crystallizing into ice.'
      },
      de: {
        q: 'Wie verbinden Eiskünste Wasser und Wind für maximale Frostwirkung?',
        truth: 'Kälte mit dem Wind tief verteilen, bevor die Wärme erstarrt',
        wrong: [
          'Das eigene Blut überhitzen, um Frost-Qi zu ersetzen',
          'Luftstrom komplett sperren, sodass Kälte feststeckt',
          'Die eigene Haut verletzen, damit Frost unkontrolliert entweicht'
        ],
        note: 'Wind trägt Kälte tief hinein, ehe sie kristallisiert.'
      }
    }
  ],
  WOOD: [
    {
      id: 'el_wood_1',
      vi: {
        q: 'Thủy và Thổ tương sinh nuôi dưỡng Mộc hệ công pháp như thế nào?',
        truth: 'Thổ giữ nền sinh trưởng bền bỉ, Thủy tưới dưỡng kinh mạch hồi phục liên tục',
        wrong: [
          'Cắt đứt hoàn toàn nước và đất để mộc khí khô héo nhanh hơn',
          'Dùng hỏa độc đốt trụi sinh cơ ngay từ bước khai mạch',
          'Gom toàn bộ mộc khí thành cục cứng không cho lưu thông'
        ],
        note: 'Cây có rễ bám Thổ, nhựa chảy nhờ Thủy mới trường xuân bất lão.'
      },
      en: {
        q: 'How do Water and Earth sustain Wood-element arts?',
        truth: 'Earth anchors resilient growth while Water continuously nourishes recovery',
        wrong: [
          'Cut off both roots and moisture to wither vitality faster',
          'Scorch fresh meridians with fire toxin from the start',
          'Hard-lock all Wood Qi into a dead motionless lump'
        ],
        note: 'Roots need Earth and sap needs Water for endless vitality.'
      },
      de: {
        q: 'Wie nähren Wasser und Erde die Holzkünste?',
        truth: 'Erde bietet festen Halt, während Wasser stetige Erholung speist',
        wrong: [
          'Wurzeln und Feuchte kappen, um die Lebenskraft zu trocknen',
          'Frische Meridiane sofort mit Feuergift verbrennen',
          'Alles Holz-Qi starr blockieren'
        ],
        note: 'Tiefe Erde und klares Wasser sichern unerschöpfliche Lebenskraft.'
      }
    }
  ],
  YIN_YANG: [
    {
      id: 'el_yinyang_1',
      vi: {
        q: 'Bí quyết tối thượng khi dung hợp Âm Dương trong một chu thiên là gì?',
        truth: 'Để Âm Dương luân chuyển xoáy kép cân bằng, không triệt tiêu lẫn nhau',
        wrong: [
          'Ép toàn bộ Dương khí nuốt chửng sạch Âm khí trong khoảnh khắc',
          'Tách rời vĩnh viễn hai cực không bao giờ giao hòa',
          'Đảo ngược ngẫu nhiên khí hải khi chưa kiểm soát nổi nhịp thở'
        ],
        note: 'Âm Dương tương tế, xoay vòng sinh sinh bất tức.'
      },
      en: {
        q: 'What is the supreme secret of merging Yin and Yang in one cycle?',
        truth: 'Maintain a balanced twin spiral where neither extreme erases the other',
        wrong: [
          'Force Yang energy to violently devour all Yin in an instant',
          'Keep both poles permanently isolated and hostile',
          'Flip the Qi sea randomly without breath control'
        ],
        note: 'Yin and Yang sustain each other through harmonious rotation.'
      },
      de: {
        q: 'Was ist das höchste Geheimnis der Yin-Yang-Verschmelzung?',
        truth: 'Eine ausgewogene Doppelspirale, in der keines das andere tilgt',
        wrong: [
          'Yang zwingen, alles Yin sofort zu verschlingen',
          'Beide Pole dauerhaft feindlich trennen',
          'Das Qi-Meer ohne Atemkontrolle zufällig umkehren'
        ],
        note: 'Harmonische Drehung lässt Yin und Yang einander nähren.'
      }
    }
  ]
};

const CORE_QUESTIONS: Record<CoreType, QuestionTemplate[]> = {
  PHAP_TU: [
    {
      id: 'core_phap_1',
      vi: {
        q: 'Khi vận hành pháp quyết thuộc Pháp Tu, điều gì quyết định độ thuần khiết của linh lực?',
        truth: 'Tinh lọc tạp khí qua từng vòng chu thiên trước khi thu về đan điền',
        wrong: [
          'Hút ồ ạt mọi tạp khí xung quanh càng nhanh càng tốt',
          'Bỏ qua đan điền, để linh lực trôi tự do ngoài da thịt',
          'Ngắt quãng hô hấp đột ngột ngay khi linh khí đang quay vòng'
        ],
        note: 'Linh lực tinh thuần giúp uy lực chiêu thức tăng mà không tổn kinh mạch.'
      },
      en: {
        q: 'In Magicka arts, what determines the purity of circulated Qi?',
        truth: 'Filtering impurities across each cycle before storing Qi in the Dantian',
        wrong: [
          'Gulping unfiltered ambient chaos as rapidly as possible',
          'Bypassing the Dantian so Qi floats loosely on the skin',
          'Snapping breathing rhythm mid-cycle'
        ],
        note: 'Pure Qi boosts spell potency without straining meridians.'
      },
      de: {
        q: 'Was bestimmt bei Magicka-Künsten die Reinheit des Qi?',
        truth: 'Unreinheiten in jedem Zyklus filtern, ehe Qi im Dantian ruht',
        wrong: [
          'Ungefilterte Umgebungsenergien hastig einsaugen',
          'Das Dantian umgehen und Qi lose auf der Haut lassen',
          'Den Atemrhythmus mitten im Zyklus abbrechen'
        ],
        note: 'Reines Qi steigert Wirkung ohne die Meridiane zu belasten.'
      }
    }
  ],
  THE_TU: [
    {
      id: 'core_the_1',
      vi: {
        q: 'Cốt lõi giúp Thể Tu tăng cấp tầng công pháp mà không tổn hại căn cốt là gì?',
        truth: 'Tuân thủ nguyên tắc tôi luyện – dưỡng tủy xen kẽ để gân cốt kịp tái tạo',
        wrong: [
          'Chịu đòn chí mạng liên tiếp không nghỉ khi gân cốt chưa liền',
          'Cắt bỏ hoàn toàn bước tắm dược và bồi bổ khí huyết',
          'Khóa cứng khớp xương trước mọi xung chấn cực mạnh'
        ],
        note: 'Phá nhi hậu lập — phá hủy có kiểm soát và dưỡng phục đúng lúc.'
      },
      en: {
        q: 'What enables Corporia practitioners to advance without ruining their frame?',
        truth: 'Alternating controlled tempering with marrow recovery so tissues rebuild',
        wrong: [
          'Taking fatal trauma nonstop with zero recovery time',
          'Abandoning medicinal baths and blood nourishment entirely',
          'Locking joints stiff against extreme shockwaves'
        ],
        note: 'Break-and-rebuild works only when recovery matches stress.'
      },
      de: {
        q: 'Wie steigen Körperkultivierer auf, ohne ihre Grundlage zu zerstören?',
        truth: 'Gezielte Abhärtung und Erholung abwechseln, damit Gewebe heilt',
        wrong: [
          'Tödliche Treffer ohne jede Erholungspause einstecken',
          'Heilbäder und Blutzufuhr vollständig streichen',
          'Gelenke vor extremen Stößen starr verriegeln'
        ],
        note: 'Wahrer Fortschritt verlangt Regeneration nach Belastung.'
      }
    }
  ],
  KHI_TU: [
    {
      id: 'core_khi_1',
      vi: {
        q: 'Bí quyết để Khí Tu phát huy tối đa sức mạnh của bí tịch binh khí là gì?',
        truth: 'Đồng điệu tâm ý với khí mạch của binh khí, đạt cảnh giới nhân khí hợp nhất',
        wrong: [
          'Dùng lực tay thô bạo đánh lệch hoàn toàn trọng tâm pháp bảo',
          'Chặn đứng thần thức liên kết khiến binh khí mất linh tính',
          'Thay đổi cách cầm nắm hỗn loạn trong mỗi nhịp tấn công'
        ],
        note: 'Vũ khí là phần nối dài của đạo tâm, không phải khối sắt vô tri.'
      },
      en: {
        q: 'What unlocks peak mastery in Weapon Qi manuals?',
        truth: 'Harmonizing mind intent with the weapon’s Qi vein until both move as one',
        wrong: [
          'Swinging blindly with brute arm force off-balance',
          'Severing spiritual link so the artifact turns dull',
          'Scrambling grip and stance randomly on every swing'
        ],
        note: 'A spirit weapon is an extension of the cultivator’s Dao intent.'
      },
      de: {
        q: 'Was entfaltet die höchste Macht in Waffen-Qi-Handbüchern?',
        truth: 'Geist und Qi-Ader der Waffe zu einer Einheit verschmelzen',
        wrong: [
          'Blind mit roher Kraft außerhalb des Gleichgewichts schlagen',
          'Die Seelenverbindung trennen, bis die Waffe abstumpft',
          'Griff und Haltung bei jedem Schlag planlos wechseln'
        ],
        note: 'Die Waffe ist die Verlängerung des eigenen Dao-Willens.'
      }
    }
  ],
  HON_TU: [
    {
      id: 'core_hon_1',
      vi: {
        q: 'Khi tu luyện công pháp Hồn Tu ở tầng cao, biện pháp phòng tâm ma hiệu quả nhất là gì?',
        truth: 'Giữ đạo tâm thanh tĩnh, quan sát vọng niệm mà không để nó lấn át thức hải',
        wrong: [
          'Cưỡng ép đè nén cảm xúc cực đoan cho đến khi nổ tung tâm trí',
          'Phóng tán toàn bộ thần thức ra ngoài bỏ trống thức hải phòng ngự',
          'Tin mù quáng vào mọi ảo ảnh khen ngợi do tâm ma dựng lên'
        ],
        note: 'Thức hải vững vàng là lá chắn tối thượng của Hồn Tu.'
      },
      en: {
        q: 'What is the most effective defense against Heart Demons in high Soul arts?',
        truth: 'Maintain lucid stillness, observing illusions without letting them seize the mind',
        wrong: [
          'Violently bottle up rage until the mind sea shatters',
          'Project all awareness outward leaving the soul unguarded',
          'Blindly trust every flattering phantom vision'
        ],
        note: 'A lucid sea of consciousness repels illusion effortlessly.'
      },
      de: {
        q: 'Was schützt in hohen Seelenkünsten am besten vor Herzdämonen?',
        truth: 'Klare Stille bewahren und Illusionen durchschauen, ohne sich fesseln zu lassen',
        wrong: [
          'Gefühle gewaltsam aufstauen, bis der Geist zerbricht',
          'Alles Bewusstsein hinausschicken und die Seele ungeschützt lassen',
          'Jeder schmeichelhaften Traumgestalt blind vertrauen'
        ],
        note: 'Ein klarer Bewusstseins-Ozean weist Trugbilder ab.'
      }
    }
  ]
};

const ART_KIND_QUESTIONS: Record<TechniqueArtKind, QuestionTemplate[]> = {
  INNER_ART: [
    {
      id: 'art_inner_1',
      vi: {
        q: 'Tâm Pháp / Nội Công cần ưu tiên phẩm chất nào để tiến cấp tầng mới ổn định?',
        truth: 'Sự kiên nhẫn và nhịp thở đều đặn xuyên suốt toàn bộ đại chu thiên',
        wrong: [
          'Cưỡng ép bùng nổ khí huyết chớp nhoáng rồi cạn kiệt',
          'Bỏ qua hoàn toàn nền tảng tầng trước để nhảy tắt',
          'Tâm trí phân tán nghe ngóng tạp âm trong lúc nhập định'
        ],
        note: 'Tâm pháp quý ở sự miên man bền bỉ.'
      },
      en: {
        q: 'Which quality matters most to safely deepen an Inner Art?',
        truth: 'Patience and steady breathing rhythm across the entire macro-cycle',
        wrong: [
          'Exploding vitality in one reckless instant until drained',
          'Ignoring foundational layers completely to skip ahead',
          'Splitting focus toward outside distractions during meditation'
        ],
        note: 'Inner arts thrive on uninterrupted calm persistence.'
      },
      de: {
        q: 'Welche Eigenschaft zählt am meisten für das Vertiefen einer Inneren Kunst?',
        truth: 'Geduld und gleichmäßiger Atem durch den gesamten großen Zyklus',
        wrong: [
          'Die Lebenskraft hektisch in einem Stoß verbrauchen',
          'Grundlagen früherer Ebenen völlig überspringen',
          'Den Geist während der Meditation ablenken lassen'
        ],
        note: 'Innere Künste gedeihen durch ruhige Beständigkeit.'
      }
    }
  ],
  MARTIAL_SKILL: [
    {
      id: 'art_martial_1',
      vi: {
        q: 'Điều gì tạo nên uy lực thực chiến thật sự cho Võ Kỹ / Thần Thông?',
        truth: 'Chọn chuẩn thời điểm phát lực, kết hợp nhịp thở và bộ pháp gọn gàng',
        wrong: [
          'Tung chiêu tối đa liên tục không quan tâm sơ hở phòng thủ',
          'Giữ chiêu thức cứng nhắc bất biến trước mọi loại đối thủ',
          'Đọc khẩu quyết thật dài rồi mới bắt đầu tụ lực'
        ],
        note: 'Phát kình đúng khoảnh khắc uy lực gấp bội.'
      },
      en: {
        q: 'What unlocks true combat potency in a Martial or Dao Skill?',
        truth: 'Precise timing of force release aligned with breath and clean footwork',
        wrong: [
          'Spamming maximum output blindly with zero defensive awareness',
          'Repeating rigid motions identically regardless of the opponent',
          'Waiting idly through pointless chants before gathering energy'
        ],
        note: 'Timing and balance multiply raw technique power.'
      },
      de: {
        q: 'Was entfesselt wahre Schlagkraft in einer Kampfkunst?',
        truth: 'Präzises Timing beim Kraftstoß im Einklang mit Atem und Stand',
        wrong: [
          'Ohne Rücksicht auf Deckung blind maximale Kraft verfeuern',
          'Starr dasselbe Muster gegen jeden Gegner wiederholen',
          'Unnötig lange zögern, bevor Energie gesammelt wird'
        ],
        note: 'Timing und Gleichgewicht vervielfachen jede Technik.'
      }
    }
  ],
  SECRET_ART: [
    {
      id: 'art_secret_1',
      vi: {
        q: 'Vì Bí Thuật / Cấm Thuật tiêu hao khí huyết và chân nguyên, quy tắc sinh tử là gì?',
        truth: 'Tính sẵn điểm dừng thu công trước khi phản phệ vượt ngưỡng chịu đựng',
        wrong: [
          'Thi triển liên hoàn cho đến khi sinh lực tụt thẳng về không',
          'Chủ động đốt cháy cả bản nguyên linh hồn khi chưa có nguy cơ',
          'Phớt lờ toàn bộ dấu hiệu đau nhói từ kinh mạch bị quá tải'
        ],
        note: 'Biết thu đúng lúc mới mượn được uy lực cấm thuật để lật ngược thế cờ.'
      },
      en: {
        q: 'Since Secret / Forbidden Arts burn HP and Qi, what is the rule of survival?',
        truth: 'Know exactly when to halt casting before backlash overwhelms your limits',
        wrong: [
          'Chain casts relentlessly until HP collapses straight to zero',
          'Burn soul origin casually even with zero real threat',
          'Ignore sharp warning pains from overloaded meridians'
        ],
        note: 'Controlled restraint turns forbidden power into a true trump card.'
      },
      de: {
        q: 'Was ist die Überlebensregel bei verbotenen Künsten mit LP-/Qi-Kosten?',
        truth: 'Den Abbruchpunkt kennen, bevor der Rückschlag die Grenzen sprengt',
        wrong: [
          'Ununterbrochen weiterwirken, bis die LP auf null fallen',
          'Die Seelenessenz grundlos gegen schwache Gegner verbrennen',
          'Warnende Schmerzen überlasteter Meridiane ignorieren'
        ],
        note: 'Maßhaltung macht verbotene Macht zur wahren Trumpfkarte.'
      }
    }
  ]
};

function seededRandom(seed: number): () => number {
  let s = Math.abs(Math.floor(seed)) || 1337;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

export function resolveTechniqueElement(tech: Technique): ElementId {
  const n = normalizeTechnique(tech);
  const text = `${n.vietnameseName || ''} ${n.name || ''} ${n.description || ''}`;
  const fallback: ElementId =
    n.coreType === 'THE_TU'
      ? 'EARTH'
      : n.coreType === 'KHI_TU'
      ? 'WIND'
      : n.coreType === 'HON_TU'
      ? 'YIN'
      : 'WATER';
  return resolveAttackElementFromText(text, fallback);
}

/**
 * Generates a localized comprehension quiz question tailored to the technique's
 * element, art kind, core type, and target layer. Zero external API calls.
 */
export function generateTechniqueLayerQuestion(
  tech: Technique,
  targetLayer: number,
  lang: AppLanguage,
  seed: number = Date.now()
): TechniqueQuizQuestion {
  const n = normalizeTechnique(tech);
  const element = resolveTechniqueElement(n);
  const coreType: CoreType = n.coreType || 'PHAP_TU';
  const artKind: TechniqueArtKind = n.artKind || 'MARTIAL_SKILL';
  const techName =
    lang === 'en' ? n.name : lang === 'de' ? n.germanName || n.name : n.vietnameseName;

  const candidates: QuestionTemplate[] = [
    ...(ELEMENT_QUESTIONS[element] || []),
    ...(CORE_QUESTIONS[coreType] || []),
    ...(ART_KIND_QUESTIONS[artKind] || [])
  ];

  const rand = seededRandom(seed + targetLayer * 97 + (techName?.length || 1) * 31);
  const chosen = candidates[Math.floor(rand() * candidates.length)] || CORE_QUESTIONS.PHAP_TU[0];
  const loc = lang === 'en' ? chosen.en : lang === 'de' ? chosen.de : chosen.vi;

  const elName = getLocalizedElementName(element, lang);
  const coreLabel = getCoreLabel(coreType, lang);
  const artLabel = getArtKindLabel(artKind, lang);

  const stageNote =
    lang === 'en'
      ? targetLayer >= 8
        ? 'Apex comprehension'
        : targetLayer >= 4
        ? 'Refinement stage'
        : 'Foundation stage'
      : lang === 'de'
      ? targetLayer >= 8
        ? 'Gipfel-Verständnis'
        : targetLayer >= 4
        ? 'Verfeinerungsstufe'
        : 'Grundlagenstufe'
      : targetLayer >= 8
      ? 'Cảnh giới chí cao'
      : targetLayer >= 4
      ? 'Bậc tinh luyện'
      : 'Bậc cơ sở';

  const promptPrefix =
    lang === 'en'
      ? `[${techName} · Layer ${targetLayer} · ${elName} · ${artLabel} · ${stageNote}] `
      : lang === 'de'
      ? `[${techName} · Ebene ${targetLayer} · ${elName} · ${artLabel} · ${stageNote}] `
      : `[${techName} · Tầng ${targetLayer} · ${elName} · ${coreLabel} · ${stageNote}] `;

  const rawOptions = [
    { text: loc.truth, isCorrect: true },
    ...loc.wrong.map(text => ({ text, isCorrect: false }))
  ];

  // Fisher-Yates shuffle
  for (let i = rawOptions.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [rawOptions[i], rawOptions[j]] = [rawOptions[j], rawOptions[i]];
  }

  return {
    id: `${chosen.id}_${targetLayer}_${Math.floor(rand() * 10000)}`,
    techId: n.id,
    techName,
    element,
    coreType,
    artKind,
    targetLayer,
    prompt: `${promptPrefix}${loc.q}`,
    options: rawOptions.map(o => o.text),
    correctIndex: rawOptions.findIndex(o => o.isCorrect),
    explanation: loc.note
  };
}
