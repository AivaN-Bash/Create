package com.createwiki.seed;

import com.createwiki.model.EntryCategory;
import com.createwiki.model.EntryType;

import java.util.List;

import static com.createwiki.seed.SeedEntryData.ing;
import static com.createwiki.seed.SeedEntryData.step;

final class SeedCatalogPart1 {
    private SeedCatalogPart1() {}

    static List<SeedEntryData> entries() {
        return List.of(
            // === FLIGHT (12) ===
            new SeedEntryData(
                "hot-air-envelope", EntryType.BLOCK, EntryCategory.FLIGHT,
                "Hot Air Envelope", "ผ้าใบลูกโป่งลมร้อน",
                "Big cozy sky-blanket that catches warm air and lifts your ship.",
                "ผ้าห่มยักษ์ดักลมร้อน ช่วยดึงเรือเหาะให้ลอยขึ้นฟ้า",
                "Think of it like an upside-down soup bowl made of cloth! When warm air floats up from a burner below, it gets trapped inside this big balloon shell and pulls your whole airship up into the clouds.",
                "คิดซะว่าเป็นชามซุปผ้าใบคว่ำหน้า! พอลมร้อนลอยขึ้นมาจากเตาด้านล่าง มันจะติดอยู่ในลูกโป่งนี้แล้วค่อยๆ ยกเรือเหาะของคุณลอยขึ้นสู่ก้อนเมฆ",
                "Bigger balloons trap more hot air, so heavier ships just need a puffier hat!",
                "ลูกโป่งยิ่งใหญ่ ยิ่งเก็บลมร้อนได้เยอะ ถ้าเรือหนักก็แค่ทำหมวกลูกโป่งให้พองขึ้น!",
                List.of(
                    step("Build a closed hollow dome or sausage shape using envelope blocks.", "สร้างโดมหรือทรงไส้กรอกกลวงๆ ปิดมิดชิดด้วยบล็อกผ้าใบลูกโป่ง"),
                    step("Leave one neat opening right at the bottom center.", "เว้นช่องเปิดเล็กๆ ไว้ตรงกลางด้านล่างสุด"),
                    step("Put a Hot Air Burner underneath so warm air rises straight inside.", "วางเตาลมร้อนไว้ด้านล่าง ให้ไอร้อนลอยตรงเข้าไปด้านใน")
                ),
                List.of(
                    ing("Wool / Sail Cloth", "ขนแกะ / ผ้าใบ", "4x"),
                    ing("Wooden Framing", "โครงไม้", "4x"),
                    ing("String", "เชือก", "2x")
                ),
                "hot-air-envelope", "vermilion", 1
            ),
            new SeedEntryData(
                "hot-air-burner", EntryType.BLOCK, EntryCategory.FLIGHT,
                "Hot Air Burner", "เตาลมร้อนเรือเหาะ",
                "A mini campfire nozzle that blows warm puffs into your balloon.",
                "หัวพ่นไฟจิ๋ว เป่าลมอุ่นๆ เข้าลูกโป่งให้ลอยสูง",
                "This is the tummy-warmer of your airship! Feed it coal or fuel and turn up the flame to climb higher, or dial it down to gently float back to the grass.",
                "นี่คือเตาอุ่นพุงของเรือเหาะ! แค่ใส่ถ่านหรือเชื้อเพลิงแล้วเร่งไฟก็ลอยสูงขึ้น หรือหรี่ไฟเบาๆ เพื่อค่อยๆ ร่อนลงพื้นหญ้าอย่างนุ่มนวล",
                "Connect a Throttle Lever so you can adjust lift right from the captain's chair!",
                "ต่อเข้ากับคันเร่งเพื่อคุมระดับความสูงได้ทันทีจากเก้าอี้กัปตัน!",
                List.of(
                    step("Place the burner centered below your Hot Air Envelope opening.", "วางเตาให้ตรงกับช่องด้านล่างของผ้าใบลูกโป่ง"),
                    step("Load coal, charcoal, or blaze fuel into the burner slot.", "ใส่ถ่านหิน ถ่านไม้ หรือเชื้อเพลิงลงในเตา"),
                    step("Toggle heat up to rise and lower heat to descend softly.", "เร่งไฟเพื่อลอยขึ้น และลดไฟเพื่อร่อนลงช้าๆ")
                ),
                List.of(
                    ing("Iron Sheet", "แผ่นเหล็ก", "4x"),
                    ing("Copper Pipe", "ท่อทองแดง", "2x"),
                    ing("Campfire / Blaze Core", "กองไฟ / แกนเบลซ", "1x")
                ),
                "hot-air-burner", "vermilion", 2
            ),
            new SeedEntryData(
                "steam-vent", EntryType.BLOCK, EntryCategory.FLIGHT,
                "Steam Vent", "ท่อพ่นไอน้ำแรงดัน",
                "Pssshhh! Shoots a spicy cloud of steam to push your ship like a rocket.",
                "ฟู่! พ่นเมฆไอน้ำแรงดันสูง ผลักเรือให้พุ่งเหมือนจรวด",
                "Remember how a whistling tea kettle blows steam out of its spout? Put a Steam Vent on the back of your ship, pipe in pressurized steam, and watch your contraption zoom forward!",
                "จำกาน้ำร้อนที่พ่นไอน้ำฟู่ๆ ได้ไหม? ติดท่อพ่นไอน้ำไว้ท้ายเรือ ต่อไอน้ำแรงดันสูงเข้าไป แล้วดูเรือของคุณพุ่งทะยานไปข้างหน้าได้เลย!",
                "Point tiny vents sideways to strafe or help giant ships turn faster.",
                "หันท่อพ่นไอน้ำออกด้านข้างเพื่อช่วยเรือลำยักษ์เลี้ยวไวขึ้นได้ด้วย",
                List.of(
                    step("Attach the Steam Vent facing opposite the direction you want to go.", "ติดท่อพ่นไอน้ำหันไปตรงข้ามทิศที่อยากให้เรือพุ่ง"),
                    step("Pipe steam from a boiler or portable steam source into the back.", "ต่อท่อไอน้ำจากหม้อต้มเข้าทางด้านหลังท่อพ่น"),
                    step("Open the valve with redstone or a lever for instant thrust.", "เปิดวาล์วด้วยเรดสโตนหรือคันโยกเพื่อรับแรงดันทันที")
                ),
                List.of(
                    ing("Copper Sheet", "แผ่นทองแดง", "4x"),
                    ing("Fluid Pipe", "ท่อของเหลว", "2x"),
                    ing("Brass Nozzle", "หัวฉีดทองเหลือง", "1x")
                ),
                "steam-vent", "vermilion", 3
            ),
            new SeedEntryData(
                "propeller-bearing", EntryType.BLOCK, EntryCategory.FLIGHT,
                "Propeller Bearing", "แกนหมุนใบพัด",
                "The spinning shoulder that turns rotational power into forward wind.",
                "หัวไหล่หมุนติ้ว เปลี่ยนแรงปั่นเฟืองเป็นลมดันเรือไปข้างหน้า",
                "A Propeller Bearing is like the motor inside a desk fan. Hook up spinning shafts to its back, stick blades on its front, and it blows a big gust of wind to push or pull your airship!",
                "แกนหมุนใบพัดก็เหมือนมอเตอร์ในพัดลมตั้งโต๊ะ ต่อเพลาหมุนเข้าด้านหลัง ติดใบพัดไว้ด้านหน้า มันก็จะเป่าลมแรงๆ ดันเรือเหาะให้เคลื่อนที่ทันที!",
                "Spin it faster for more push, or flip spin direction to fly in reverse.",
                "ยิ่งหมุนเร็วยิ่งพุ่งแรง และหมุนกลับทางเพื่อถอยหลังได้ด้วย",
                List.of(
                    step("Mount the Propeller Bearing on the nose or tail of your hull.", "ติดแกนหมุนใบพัดไว้ที่หัวหรือท้ายลำเรือ"),
                    step("Connect wooden, andesite, or smart propeller blades to the front.", "เสียบใบพัดไม้ ใบพัดแอนดีไซต์ หรือใบพัดอัจฉริยะไว้ด้านหน้า"),
                    step("Feed rotational power (RPM) from a Portable Engine into the back.", "ส่งแรงหมุน RPM จากเครื่องยนต์พกพาเข้าด้านหลัง")
                ),
                List.of(
                    ing("Andesite Casing", "โครงแอนดีไซต์", "1x"),
                    ing("Shaft", "เพลาหมุน", "1x"),
                    ing("Brass Ring", "วงแหวนทองเหลือง", "2x")
                ),
                "propeller-bearing", "vermilion", 4
            ),
            new SeedEntryData(
                "gyroscopic-propeller-bearing", EntryType.BLOCK, EntryCategory.FLIGHT,
                "Gyroscopic Propeller Bearing", "แกนใบพัดไจโรทรงตัว",
                "A smart spinning fan that also keeps your ship upright like a spinning top.",
                "พัดลมสุดฉลาดที่ช่วยประคองเรือให้ตั้งตรงเหมือนลูกข่างไม่ยอมล้ม",
                "Have you ever seen a spinning top refuse to tip over? This fancy bearing spins blades AND adds invisible balancing magic so your airship stops wobbling like jelly!",
                "เคยเห็นลูกข่างที่หมุนแล้วตั้งตรงไม่ยอมล้มไหม? แกนใบพัดรุ่นอัปเกรดนี้ทั้งปั่นลมและช่วยทรงตัวให้เรือเหาะนิ่งกริบ ไม่โยกเยกเหมือนเยลลี่!",
                "Lifesaver for tall airships and nimble fighter planes.",
                "ตัวช่วยชีวิตสำหรับเรือเหาะทรงสูงและเครื่องบินรบสุดคล่องแคล่ว",
                List.of(
                    step("Place it near the ship's center line for the calmest balance.", "วางใกล้แนวกลางลำเรือเพื่อให้ทรงตัวนิ่งที่สุด"),
                    step("Attach propeller blades just like a standard Propeller Bearing.", "ติดใบพัดด้านหน้าเหมือนแกนใบพัดทั่วไป"),
                    step("Supply steady RPM so the gyro stays active mid-flight.", "จ่ายแรงหมุนอย่างสม่ำเสมอเพื่อให้ไจโรทำงานตลอดการบิน")
                ),
                List.of(
                    ing("Propeller Bearing", "แกนหมุนใบพัด", "1x"),
                    ing("Precision Mechanism", "กลไกความละเอียดสูง", "1x"),
                    ing("Brass Sheet", "แผ่นทองเหลือง", "2x")
                ),
                "gyroscopic-propeller-bearing", "vermilion", 5
            ),
            new SeedEntryData(
                "wooden-propeller", EntryType.BLOCK, EntryCategory.FLIGHT,
                "Wooden Propeller", "ใบพัดไม้เริ่มต้น",
                "Light, cheap, cheerful blades for your very first flying raft.",
                "ใบพัดไม้น้ำหนักเบา ราคาประหยัด เหมาะกับเรือเหาะลำแรก",
                "Made from simple planks, Wooden Propellers are super light and easy to craft on day one. They give gentle push — perfect for learning to fly without zooming into a mountain!",
                "ทำจากแผ่นไม้ธรรมดา น้ำหนักเบาและคราฟต์ง่ายตั้งแต่วันแรก ให้แรงผลักนุ่มนวล เหมาะมากสำหรับฝึกขับไม่ให้พุ่งชนภูเขา!",
                "Great for slow scenic blimps and starter gliders.",
                "เหมาะสุดๆ กับเรือเหาะชมวิวชิลๆ และเครื่องร่อนเริ่มต้น",
                List.of(
                    step("Craft a set of 2 to 4 Wooden Propeller blades.", "คราฟต์ใบพัดไม้ 2 ถึง 4 ใบ"),
                    step("Click them directly onto a Propeller Bearing face.", "คลิกติดลงบนหน้าแกนหมุนใบพัดโดยตรง"),
                    step("Keep blades clear of walls so they spin freely.", "เว้นระยะรอบใบพัดให้โล่งไม่ชนผนังเรือ")
                ),
                List.of(
                    ing("Wooden Planks", "แผ่นไม้", "3x"),
                    ing("Andesite Alloy", "โลหะผสมแอนดีไซต์", "1x")
                ),
                "wooden-propeller", "vermilion", 6
            ),
            new SeedEntryData(
                "andesite-propeller", EntryType.BLOCK, EntryCategory.FLIGHT,
                "Andesite Propeller", "ใบพัดแอนดีไซต์แข็งแกร่ง",
                "Tough metal-rimmed blades that chew through air for real speed.",
                "ใบพัดขอบโลหะสุดแกร่ง ตัดอากาศฉับไว บินเร็วทันใจ",
                "When wood isn't punchy enough, upgrade to Andesite Propellers! Their sturdy blades bite harder into the air, hauling heavy cargo ships and fast cruisers with ease.",
                "เมื่อใบพัดไม้แรงไม่พอ อัปเกรดมาใช้ใบพัดแอนดีไซต์เลย! ใบพัดแข็งแรงกินลมได้เต็มคำ ลากเรือบรรทุกของหนักหรือเรือเร็วได้สบายๆ",
                "Best everyday workhorse blade before you unlock brass tech.",
                "ใบพัดคู่ใจสายลุยที่คุ้มที่สุดก่อนปลดล็อกยุคทองเหลือง",
                List.of(
                    step("Swap out wooden blades on your bearing for Andesite Propellers.", "ถอดใบพัดไม้แล้วใส่ใบพัดแอนดีไซต์แทน"),
                    step("Add a bit more rotational power so the heavier blades reach top RPM.", "เพิ่มแรงปั่นอีกนิดให้ใบพัดหมุนเต็มรอบ"),
                    step("Test thrust in open sky before hauling cargo.", "ลองเทสต์แรงดันกลางฟ้าโล่งก่อนขนของจริง")
                ),
                List.of(
                    ing("Andesite Alloy", "โลหะผสมแอนดีไซต์", "3x"),
                    ing("Iron Sheet", "แผ่นเหล็ก", "2x")
                ),
                "andesite-propeller", "vermilion", 7
            ),
            new SeedEntryData(
                "smart-propeller", EntryType.BLOCK, EntryCategory.FLIGHT,
                "Smart Propeller", "ใบพัดอัจฉริยะปรับมุมได้",
                "Brass-tipped blades that tilt on command for instant brake or boost.",
                "ใบพัดปลายทองเหลือง ปรับองศาได้ดั่งใจ เร่งก็ไว เบรคก็กริบ",
                "Smart Propellers can twist their blades mid-spin! That means your engine never has to stop — you can hover in place, boost forward, or slam reverse just by changing the blade angle.",
                "ใบพัดอัจฉริยะหมุนบิดองศาใบได้ตอนกำลังปั่น! เครื่องยนต์ไม่ต้องดับเลย แค่ปรับมุมใบก็ลอยนิ่ง เร่งสปีด หรือเบรคถอยหลังได้ทันที",
                "Feels like magic when parking inside a tight sky-dock.",
                "จอดเทียบท่าเรือลอยฟ้าแคบๆ ได้เป๊ะเหมือนมีเวทมนตร์",
                List.of(
                    step("Mount Smart Propellers onto a Propeller Bearing.", "ติดใบพัดอัจฉริยะบนแกนหมุนใบพัด"),
                    step("Link a redstone signal or Throttle Lever to control blade pitch.", "เชื่อมสัญญาณเรดสโตนหรือคันเร่งเพื่อคุมมุมบิดใบพัด"),
                    step("Set neutral pitch to idle quietly without stopping the engine.", "ปรับมุมเป็นศูนย์เพื่อจอดนิ่งโดยไม่ต้องดับเครื่อง")
                ),
                List.of(
                    ing("Brass Sheet", "แผ่นทองเหลือง", "3x"),
                    ing("Electron Tube", "หลอดอิเล็กตรอน", "1x"),
                    ing("Andesite Propeller", "ใบพัดแอนดีไซต์", "1x")
                ),
                "smart-propeller", "vermilion", 8
            ),
            new SeedEntryData(
                "levitite", EntryType.BLOCK, EntryCategory.FLIGHT,
                "Levitite", "หินลอยฟ้าเลวิไทต์",
                "A floaty sky-mineral that makes heavy ships feel light as a feather.",
                "แร่ลอยฟ้าสุดมหัศจรรย์ ทำให้เรือเหล็กหนักอึ้งเบาหวิวเหมือนขนนก",
                "Levitite is a silly rock that forgot how gravity works! Tuck a few blocks inside your airship hull and it gently lifts upward all by itself — no balloon or flame needed.",
                "เลวิไทต์คือหินสุดป่วนที่ลืมวิธีตกตามแรงโน้มถ่วง! ซ่อนไว้ในท้องเรือไม่กี่ก้อน เรือก็จะลอยขึ้นเองเบาๆ โดยไม่ต้องง้อลูกโป่งหรือไฟเลย",
                "Hide it under floorboards for sleek sci-fi hovercraft builds!",
                "ซ่อนไว้ใต้พื้นเรือเพื่อสร้างยานลอยฟ้าทรงไซไฟสุดเท่ได้!",
                List.of(
                    step("Place Levitite blocks evenly across the left and right sides of your ship.", "วางบล็อกเลวิไทต์ให้สมดุลทั้งฝั่งซ้ายและขวาของลำเรือ"),
                    step("Add blocks one by one until your ship hovers right where you like.", "ค่อยๆ เพิ่มทีละก้อนจนเรือลอยนิ่งในระดับที่พอใจ"),
                    step("Pair with small thrusters or propellers to steer around.", "จับคู่กับใบพัดเล็กๆ เพื่อบังคับทิศทาง")
                ),
                List.of(
                    ing("Raw Levitite Ore", "แร่เลวิไทต์ดิบ", "4x"),
                    ing("Brass Frame", "กรอบทองเหลือง", "2x")
                ),
                "levitite", "vermilion", 9
            ),
            new SeedEntryData(
                "pearlescent-levitite", EntryType.BLOCK, EntryCategory.FLIGHT,
                "Pearlescent Levitite", "เลวิไทต์ประกายมุก",
                "Supercharged shimmering float-stone for lifting giant sky-castles.",
                "หินลอยฟ้ารุ่นอัปเกรดประกายมุก พลังยกมหาศาล แบกปราสาทลอยฟ้าได้สบาย",
                "Take regular Levitite, polish it with magical sparkle, and boom — Pearlescent Levitite! One shiny block lifts way more weight, so you can float thick stone fortresses with fewer blocks.",
                "เอาเลวิไทต์ธรรมดามาขัดเกลาจนส่องประกายมุก ได้เป็นพลังยกขั้นสุดยอด! ก้อนเดียวแบกน้ำหนักได้เยอะกว่าเดิมหลายเท่า ยกป้อมหินทั้งหลังได้สบาย",
                "Looks gorgeous glowing through glass hull windows at night.",
                "เรืองแสงทะลุกระจกท้องเรือตอนกลางคืน สวยสะกดตามาก",
                List.of(
                    step("Refine standard Levitite into Pearlescent Levitite.", "แปรรูปเลวิไทต์ธรรมดาเป็นเลวิไทต์ประกายมุก"),
                    step("Place near the heavy core of large battleships or sky bases.", "วางใกล้จุดที่หนักที่สุดของเรือรบหรือฐานลอยฟ้า"),
                    step("Balance carefully — too many blocks will send you to cloud nine fast!", "คำนวณจำนวนดีๆ ใส่มากไปเดี๋ยวเรือพุ่งทะลุเมฆไม่รู้ตัว!")
                ),
                List.of(
                    ing("Levitite", "หินเลวิไทต์", "2x"),
                    ing("End Pearl / Glow Dust", "ไข่มุกเอนเดอร์ / ผงเรืองแสง", "2x"),
                    ing("Polished Brass", "ทองเหลืองขัดเงา", "2x")
                ),
                "pearlescent-levitite", "vermilion", 10
            ),
            new SeedEntryData(
                "airfoil-sail", EntryType.BLOCK, EntryCategory.FLIGHT,
                "Airfoil Sail", "ปีกผ้าใบสร้างแรงยก",
                "Airplane wing blocks that glide smoothly whenever you move forward.",
                "บล็อกปีกเครื่องบิน ร่อนลมเนียนกริบแค่ขยับไปข้างหน้า",
                "Stick your flat hand out a car window and tilt it — feel the wind lift it up? Airfoil Sails do that exact trick for your plane, turning forward speed into smooth gliding lift!",
                "เคยยื่นมือแบนๆ ออกนอกหน้าต่างรถแล้วเอียงมือให้ลมยกขึ้นไหม? ปีกผ้าใบทำแบบนั้นเป๊ะเลย เปลี่ยนความเร็วไปข้างหน้าให้เป็นแรงยกร่อนกลางอากาศ!",
                "Tilt tail sails slightly to make your plane climb or dive smoothly.",
                "เอียงปีกหางนิดเดียวก็ช่วยให้เครื่องบินเชิดหัวขึ้นหรือดำดิ่งได้นุ่มนวล",
                List.of(
                    step("Build symmetrical left and right wings from Airfoil Sail blocks.", "ต่อปีกซ้ายและขวาให้เท่ากันด้วยบล็อกปีกผ้าใบ"),
                    step("Add a small tail fin at the back to keep your nose pointing straight.", "ติดครีบหางเล็กๆ ด้านหลังช่วยให้หัวเครื่องบินตรงไม่ส่าย"),
                    step("Accelerate with a propeller — lift kicks in automatically as speed rises!", "เร่งเครื่องด้วยใบพัด พอยิ่งเร็ว แรงยกก็จะทำงานอัตโนมัติ!")
                ),
                List.of(
                    ing("Sail Frame", "โครงผ้าใบ", "2x"),
                    ing("Wool Cloth", "ผ้าขนแกะ", "2x"),
                    ing("Wooden Stick", "กิ่งไม้", "2x")
                ),
                "airfoil-sail", "vermilion", 11
            ),
            new SeedEntryData(
                "mounted-potato-cannon", EntryType.BLOCK, EntryCategory.FLIGHT,
                "Mounted Potato Cannon", "ปืนใหญ่มันฝรั่งติดเรือ",
                "A hilarious spud-blaster bolted right onto your airship deck!",
                "ปืนยิงมันฝรั่งสุดฮา ติดตั้งบนดาดฟ้าเรือเหาะ ยิงมันส์กระจาย!",
                "Why fight sky pirates with boring arrows when you can launch baked potatoes at Mach 1? Bolt this brass cannon to your deck, hop in the seat or wire redstone, and serve hot mashed chaos!",
                "จะยิงธนูธรรมดาทำไมในเมื่อยิงมันฝรั่งความเร็วเสียงได้! ขันน็อตปืนใหญ่ทองเหลืองนี้ติดดาดฟ้าเรือ เติมมันฝรั่ง แล้วกดยิงแจกความป่วนกลางเวหาได้เลย!",
                "Different veggies have different kick — try poisonous potatoes or carrots too.",
                "ผักแต่ละชนิดแรงยิงต่างกัน ลองใส่มันฝรั่งพิษหรือแครอทดูสิ",
                List.of(
                    step("Mount the cannon on a Swivel Bearing or right on the bow rail.", "ติดปืนใหญ่บนแท่นหมุนหรือตรงหัวเรือ"),
                    step("Load potatoes or veggies into an attached hopper or ammo chest.", "ใส่มันฝรั่งลงในกล่องกระสุนหรือฮอปเปอร์ที่ต่อไว้"),
                    step("Aim and trigger with redstone or your pilot controls — fire!", "เล็งแล้วกดยิงด้วยเรดสโตนหรือปุ่มควบคุม — ตูม!")
                ),
                List.of(
                    ing("Potato Cannon", "ปืนมันฝรั่ง", "1x"),
                    ing("Brass Casing", "โครงทองเหลือง", "1x"),
                    ing("Iron Mount", "ขาตั้งเหล็ก", "2x")
                ),
                "mounted-potato-cannon", "vermilion", 12
            ),

            // === PHYSICS (11) ===
            new SeedEntryData(
                "physics-assembler", EntryType.BLOCK, EntryCategory.PHYSICS,
                "Physics Assembler", "แท่นประกอบร่างฟิสิกส์",
                "The magic 'WAKE UP!' button that turns normal blocks into a real moving ship.",
                "ปุ่มวิเศษ 'ตื่นได้แล้ว!' เปลี่ยนบล็อกแข็งๆ ให้กลายเป็นเรือที่บินได้จริง",
                "Every single flying ship or driving car starts right here! Glue your blocks together, stick a Physics Assembler on the frame, flip the switch, and POOF — your statue turns into a real wobbly, flying physics contraption!",
                "เรือเหาะและรถทุกคันเริ่มต้นที่บล็อกนี้! ทากาวเชื่อมบล็อกให้ติดกัน วางแท่นประกอบร่างฟิสิกส์ลงไป แล้วกดสวิตช์ ปิ๊ง! ก้อนบล็อกนิ่งๆ จะกลายเป็นยานพาหนะฟิสิกส์ที่วิ่งและบินได้จริง!",
                "Hit it again anytime to freeze your ship back into blocks for easy upgrades.",
                "กดอีกครั้งเมื่อไหร่ก็ได้เพื่อแปลงกลับเป็นบล็อกนิ่งๆ เอาไว้ต่อเติมง่ายๆ",
                List.of(
                    step("Build your ship or car on flat ground (leave 1 block air gap underneath).", "ต่อเรือหรือรถบนพื้นเรียบ โดยเว้นช่องว่างใต้ท้อง 1 บล็อกไม่ให้ติดดิน"),
                    step("Glue all parts together using Super Glue or Honey Glue.", "ทากาวเชื่อมทุกชิ้นส่วนให้ติดเป็นชิ้นเดียวกัน"),
                    step("Attach the Physics Assembler and power it to launch into physics mode!", "แปะแท่นประกอบร่างฟิสิกส์แล้วจ่ายสัญญาณเพื่อปลุกชีพยานพาหนะ!")
                ),
                List.of(
                    ing("Brass Casing", "โครงทองเหลือง", "1x"),
                    ing("Precision Mechanism", "กลไกความละเอียดสูง", "1x"),
                    ing("Redstone Torch", "คบเพลิงเรดสโตน", "1x")
                ),
                "physics-assembler", "brass", 13
            ),
            new SeedEntryData(
                "portable-engine", EntryType.BLOCK, EntryCategory.PHYSICS,
                "Portable Engine", "เครื่องยนต์พกพา",
                "A tiny spinning powerhouse that fits right inside your ship or car.",
                "ขุมพลังหมุนติ้วขนาดจิ๋ว ใส่ในท้องเรือหรือหน้ารถได้สบาย",
                "You can't drag a giant waterwheel through the clouds! The Portable Engine is a compact little motor that burns fuel on board and pumps out fresh spinning power (RPM) for propellers and wheels.",
                "เราคงลากกังหันน้ำยักษ์ขึ้นฟ้าไปด้วยไม่ได้ใช่ไหม? เครื่องยนต์พกพานี่แหละคือมอเตอร์จิ๋วสุดแรง เผาเชื้อเพลิงบนรถหรือเรือแล้วปั่นแรงหมุนส่งให้ใบพัดกับล้อทันที!",
                "Link a Throttle Lever to rev it gently for parking or full-blast for takeoff.",
                "ต่อเข้าคันเร่งเพื่อเร่งเบาๆ ตอนจอด หรือบิดมิดไมล์ตอนทะยานขึ้นฟ้า",
                List.of(
                    step("Bolt the Portable Engine securely inside your engine bay.", "ติดตั้งเครื่องยนต์พกพาไว้ในห้องเครื่องของเรือหรือรถ"),
                    step("Feed fuel (coal, lava, or biofuel) via a chest or funnel.", "ป้อนเชื้อเพลิงอย่างถ่านหรือน้ำมันผ่านกล่องหรือกรวย"),
                    step("Run shafts and cogwheels from its output face to propellers or wheels.", "ต่อเพลาและเฟืองจากช่องจ่ายกำลังไปยังใบพัดหรือล้อ")
                ),
                List.of(
                    ing("Brass Casing", "โครงทองเหลือง", "1x"),
                    ing("Steam Engine Core", "แกนเครื่องจักรไอน้ำ", "1x"),
                    ing("Shaft", "เพลาหมุน", "2x")
                ),
                "portable-engine", "brass", 14
            ),
            new SeedEntryData(
                "swivel-bearing", EntryType.BLOCK, EntryCategory.PHYSICS,
                "Swivel Bearing", "ข้อต่อหมุนอิสระ",
                "A rotating elbow joint for turrets, tilting wings, and turning front wheels.",
                "ข้อต่อหัวหมุน สำหรับป้อมปืน ปีกปรับองศา หรือล้อหน้าเลี้ยวซ้ายขวา",
                "Want a steering wheel that actually turns your front tires, or a wing that tilts upward like a helicopter? A Swivel Bearing lets one mini-contraption spin cleanly on top of your main ship!",
                "อยากให้ล้อหน้าเลี้ยวได้จริง หรืออยากให้ปีกหมุนตั้งฉากเหมือนเฮลิคอปเตอร์ไหม? ข้อต่อหมุนอิสระช่วยให้ชิ้นส่วนลูกหมุนได้อย่างลื่นไหลบนตัวเรือหลัก!",
                "Great for VTOL tilt-rotor aircraft that take off straight up!",
                "สุดปังสำหรับเครื่องบินใบพัดกระดกที่ขึ้นบินแนวตรงได้เหมือนโดรน!",
                List.of(
                    step("Place the Swivel Bearing where you want a moving sub-part.", "วางข้อต่อหมุนตรงจุดที่อยากให้ชิ้นส่วนขยับหมุนได้"),
                    step("Glue the sub-part (like a turret or wheel fork) to its moving face.", "ทากาวติดชิ้นส่วนย่อย เช่น ป้อมปืนหรือแกนล้อ ไว้บนหน้าหมุน"),
                    step("Send rotation or steering input to swing it left and right.", "ส่งแรงหมุนหรือสัญญาณพวงมาลัยเพื่อบิดซ้ายขวา")
                ),
                List.of(
                    ing("Mechanical Bearing", "ตลับลูกปืนกลไก", "1x"),
                    ing("Brass Ring", "วงแหวนทองเหลือง", "2x")
                ),
                "swivel-bearing", "brass", 15
            ),
            new SeedEntryData(
                "torsion-spring", EntryType.BLOCK, EntryCategory.PHYSICS,
                "Torsion Spring", "สปริงบิดเก็บแรง",
                "Wind it up like a toy car, let go, and ZOOM — bouncy stored energy!",
                "ไขลานเหมือนรถของเล่น พอปล่อยมือก็พุ่งปรู๊ด เก็บแรงดีดไว้เต็มเปี่ยม!",
                "Just like winding up a clockwork toy mouse! A Torsion Spring twists tight to store rotational energy and snaps parts back to center — awesome for bouncy suspension or emergency power bursts.",
                "เหมือนไขลานหนูของเล่นเป๊ะเลย! สปริงบิดจะเก็บพลังงานหมุนไว้ตอนถูกบิด แล้วดีดชิ้นส่วนกลับมาตั้งตรง เหมาะมากสำหรับทำโช้ครถเด้งดึ๋งหรือแรงดีดฉุกเฉิน",
                "Put them on wheel arms so bumpy hills feel like riding a marshmallow.",
                "ติดไว้กับขาล้อเพื่อให้วิ่งผ่านเนินขรุขระได้นุ่มเหมือนเหยียบมาร์ชเมลโล่",
                List.of(
                    step("Place the Torsion Spring inline between a frame and a moving arm.", "วางสปริงบิดคั่นระหว่างตัวถังกับแขนกลหรือล้อ"),
                    step("Tune tension with a Wrench so it isn't too floppy or too stiff.", "ใช้ประแจปรับความตึงสปริงไม่ให้อ่อนหรือแข็งเกินไป"),
                    step("Watch it absorb bumps and snap steering right back to center.", "ดูมันซับแรงกระแทกและดีดพวงมาลัยคืนศูนย์อัตโนมัติ")
                ),
                List.of(
                    ing("Iron Rod", "แท่งเหล็ก", "3x"),
                    ing("Copper Coil", "ขดลวดทองแดง", "2x"),
                    ing("Andesite Alloy", "โลหะผสมแอนดีไซต์", "2x")
                ),
                "torsion-spring", "brass", 16
            ),
            new SeedEntryData(
                "steering-wheel", EntryType.BLOCK, EntryCategory.PHYSICS,
                "Steering Wheel", "พวงมาลัยกัปตัน",
                "Grab the wheel and press WASD to steer your ship or car like a pro.",
                "จับพวงมาลัยแล้วกด WASD ขับเรือเหาะหรือซิ่งรถได้เหมือนมือโปร",
                "Sit in your seat, grab the Steering Wheel, and your keyboard keys magically turn into left/right steering! It sends smooth analog signals to rudders, propellers, or front tires.",
                "นั่งเก้าอี้ จับพวงมาลัย แล้วปุ่มคีย์บอร์ดจะกลายเป็นตัวบังคับเลี้ยวทันที! ส่งสัญญาณนุ่มนวลไปยังหางเสือ ใบพัด หรือล้อหน้าได้แบบเป๊ะๆ",
                "Looks super classy in brass and spruce wood on a pirate airship deck.",
                "สีทองเหลืองตัดไม้สปรูซ ดูเท่คลาสสิกมากบนดาดฟ้าเรือโจรสลัดลอยฟ้า",
                List.of(
                    step("Place a Seat right behind where you mount the Steering Wheel.", "วางเก้าอี้นั่งไว้ด้านหลังพวงมาลัย"),
                    step("Link the wheel's output to rudders, Swivel Bearings, or Steering axles.", "เชื่อมสัญญาณจากพวงมาลัยไปยังหางเสือหรือข้อต่อล้อหน้า"),
                    step("Right-click the wheel to steer smoothly with A and D!", "คลิกขวาจับพวงมาลัยแล้วเลี้ยวด้วยปุ่ม A กับ D ได้เลย!")
                ),
                List.of(
                    ing("Wooden Planks", "แผ่นไม้", "4x"),
                    ing("Brass Sheet", "แผ่นทองเหลือง", "2x"),
                    ing("Shaft", "เพลาหมุน", "1x")
                ),
                "steering-wheel", "brass", 17
            ),
            new SeedEntryData(
                "throttle-lever", EntryType.BLOCK, EntryCategory.PHYSICS,
                "Throttle Lever", "คันเร่งปรับระดับ",
                "Push forward to go fast, pull back to chill — smooth speed control!",
                "ดันไปข้างหน้าเพื่อซิ่ง ดึงกลับเพื่อชะลอ คุมความเร็วได้เนียนกริบ!",
                "Unlike a normal Minecraft lever that's only ON or OFF, a Throttle Lever slides through 15 smooth notches! Push it a tiny bit for gentle hovering, or slam it all the way forward for turbo speed.",
                "ไม่เหมือนคันโยกมายคราฟต์ทั่วไปที่มีแค่เปิดกับปิด คันเร่งปรับระดับเลื่อนได้ละเอียดถึง 15 ระดับ! ดันเบาๆ เพื่อจอดเทียบท่า หรือดันสุดเพื่อซิ่งเต็มสปีด",
                "Put two side by side for twin-engine planes — feels just like a real cockpit!",
                "วางคู่กันสองอันสำหรับเครื่องบินสองเครื่องยนต์ ฟีลเหมือนห้องนักบินจริงสุดๆ!",
                List.of(
                    step("Mount the Throttle Lever right beside your pilot seat.", "ติดคันเร่งไว้ข้างๆ เก้าอี้นักบินให้เอื้อมถึงง่าย"),
                    step("Wire its analog redstone output to engines, burners, or clutches.", "ต่อสายสัญญาณเรดสโตนไปยังเครื่องยนต์ เตาลมร้อน หรือคลัตช์"),
                    step("Scroll or click to dial exact speed from 0% to 100%.", "คลิกหรือเลื่อนเพื่อปรับความเร็วได้ละเอียดตั้งแต่ 0% ถึง 100%")
                ),
                List.of(
                    ing("Brass Ingot", "แท่งทองเหลือง", "2x"),
                    ing("Redstone Dust", "ผงเรดสโตน", "2x"),
                    ing("Lever", "คันโยก", "1x")
                ),
                "throttle-lever", "brass", 18
            ),
            new SeedEntryData(
                "contraption-diagram", EntryType.BLOCK, EntryCategory.PHYSICS,
                "Contraption Diagram", "โต๊ะพิมพ์เขียวฟิสิกส์",
                "An X-ray blueprint viewer showing your ship's center of weight and lift.",
                "จอเอกซเรย์พิมพ์เขียว โชว์จุดศูนย์ถ่วงและจุดแรงยกของเรือแบบเห็นชัดๆ",
                "Ever wonder why your airship flips upside down like a clumsy turtle? Pop open the Contraption Diagram! It shows cute glowing dots for where your weight sits and where your lift pushes so you can balance it in seconds.",
                "เคยสงสัยไหมว่าทำไมเรือเหาะชอบพลิกหงายท้องเหมือนเต่า? เปิดโต๊ะพิมพ์เขียวฟิสิกส์ดูเลย! มันจะโชว์จุดเรืองแสงบอกว่าตรงไหนหนัก ตรงไหนลอย ช่วยให้จัดสมดุลเสร็จในไม่กี่วินาที",
                "Keep the Lift dot slightly above the Weight dot for rock-solid stability!",
                "จัดให้จุดแรงยกอยู่สูงกว่าจุดศูนย์ถ่วงนิดหน่อย เรือจะนิ่งสุดๆ ไม่มีคว่ำ!",
                List.of(
                    step("Place the Contraption Diagram beside your ship dock.", "วางโต๊ะพิมพ์เขียวไว้ข้างๆ อู่ต่อเรือ"),
                    step("Link it to your Physics Assembler to scan the build.", "เชื่อมเข้ากับแท่นประกอบร่างฟิสิกส์เพื่อสแกนตัวเรือ"),
                    step("Align Center of Mass and Center of Lift before your maiden flight.", "ขยับบล็อกให้จุดศูนย์ถ่วงและจุดแรงยกตรงแนวกันก่อนบินจริง")
                ),
                List.of(
                    ing("Brass Casing", "โครงทองเหลือง", "1x"),
                    ing("Schematic Table", "โต๊ะพิมพ์เขียว", "1x"),
                    ing("Glass Pane", "กระจกแผ่น", "2x")
                ),
                "contraption-diagram", "brass", 19
            ),
            new SeedEntryData(
                "honey-glue", EntryType.BLOCK, EntryCategory.PHYSICS,
                "Honey Glue", "กาวน้ำผึ้งสุดหนึบ",
                "Sweet golden sticky stuff that holds blocks together without Slime!",
                "กาวสีทองหอมหวาน ยึดบล็อกให้ติดแน่นหนึบโดยไม่ต้องล่าสไลม์!",
                "Can't find a swamp for slimeballs? No problem! Bees make Honey Glue that sticks ship blocks together just as snugly — plus it smells like pancakes while you build.",
                "หาสไลม์ไม่เจอเหรอ? ไม่ต้องห่วง! กาวน้ำผึ้งจากน้องผึ้งติดบล็อกเรือได้แน่นหนึบเหมือนกันเป๊ะ แถมตอนต่อเรือยังหอมหวานเหมือนแพนเค้กอีกด้วย",
                "Drag a box with Honey Glue just like Super Glue to bond whole walls at once.",
                "ลากคลุมทั้งกล่องเหมือนซุปเปอร์กลูเพื่อติดผนังเรือทีเดียวทั้งแผงได้เลย",
                List.of(
                    step("Hold Honey Glue and right-click the first corner of your ship.", "ถือกาวน้ำผึ้งแล้วคลิกขวาที่มุมแรกของตัวเรือ"),
                    step("Walk to the opposite corner and right-click to glue the whole box.", "เดินไปมุมตรงข้ามแล้วคลิกขวาเพื่อทากาวเชื่อมทั้งกล่อง"),
                    step("Check for glowing yellow outlines so no blocks get left behind!", "เช็กเส้นกรอบสีเหลืองเรืองแสงว่าติดครบทุกบล็อกแล้ว!")
                ),
                List.of(
                    ing("Honey Bottle", "ขวดน้ำผึ้ง", "2x"),
                    ing("Iron Sheet", "แผ่นเหล็ก", "1x"),
                    ing("Paper", "กระดาษ", "1x")
                ),
                "honey-glue", "brass", 20
            ),
            new SeedEntryData(
                "docking-connector", EntryType.BLOCK, EntryCategory.PHYSICS,
                "Docking Connector", "หัวเชื่อมต่อเทียบท่า",
                "Magnetic airship handshake that locks ships to stations and shares items!",
                "มือจับแม่เหล็ก ล็อกเรือติดกับท่าเรือลอยฟ้า พร้อมถ่ายของและพลังงานทันที!",
                "Parking a floating ship in mid-air is tricky — unless you have Docking Connectors! Fly close to a matching dock ring and CLUNK! Your ship snaps tight so pipes, belts, and players can cross safely.",
                "จอดเรือกลางอากาศให้ตรงช่องมันยาก แต่หัวเชื่อมต่อเทียบท่าช่วยได้! แค่บินเข้าใกล้ห่วงที่ท่าเรือ ปั๊ก! เรือจะดูดล็อกติดกันทันที ส่งของ ส่งน้ำมัน หรือเดินข้ามได้ปลอดภัย",
                "You can even dock two flying ships together to build a giant sky-train!",
                "เอาเรือเหาะสองลำมาต่อกันกลางฟ้าเป็นขบวนรถไฟลอยฟ้าก็ได้นะ!",
                List.of(
                    step("Put one Docking Connector on your ship's side or nose.", "ติดหัวเชื่อมต่อไว้ที่ข้างเรือหรือหัวเรือ"),
                    step("Put a matching Docking Connector on your sky-base pier.", "ติดหัวเชื่อมต่ออีกอันไว้ที่ท่าเรือบนฐานลอยฟ้า"),
                    step("Approach slowly until the magnetic lock snaps and click to undock.", "ขับเข้าเทียบช้าๆ จนแม่เหล็กดูดล็อก และกดปุ่มเมื่อต้องการปลดล็อก")
                ),
                List.of(
                    ing("Brass Ring", "วงแหวนทองเหลือง", "4x"),
                    ing("Chute / Funnel", "รางส่งของ", "1x"),
                    ing("Redstone Link", "ตัวเชื่อมเรดสโตน", "1x")
                ),
                "docking-connector", "brass", 21
            ),
            new SeedEntryData(
                "analog-clutch", EntryType.BLOCK, EntryCategory.PHYSICS,
                "Analog Clutch", "คลัตช์ปรับแรงหมุนละเอียด",
                "A dimmer switch for spinning shafts — slows propellers smoothly without stopping.",
                "สวิตช์หรี่แรงหมุนสำหรับเพลา ค่อยๆ ผ่อนความเร็วใบพัดได้เนียนไม่กระตุก",
                "A regular clutch slams shafts completely OFF like hitting a brick wall. An Analog Clutch reads redstone strength from 0 to 15 so you can gently feather your speed for silky-smooth landings!",
                "คลัตช์ปกติจะตัดไฟกึกเดียวหยุดทันที แต่คลัตช์ปรับแรงละเอียดจะอ่านความแรงเรดสโตน 0 ถึง 15 ช่วยค่อยๆ ผ่อนความเร็วใบพัดให้ลงจอดได้นิ่มสุดๆ!",
                "Best friend of the Throttle Lever on every smooth-cruising airship.",
                "คู่หูซี้ปึ้กของคันเร่งปรับระดับบนเรือเหาะทุกสายชิล",
                List.of(
                    step("Insert the Analog Clutch inline on the shaft between engine and propeller.", "ใส่คลัตช์ปรับแรงคั่นกลางเพลา ระหว่างเครื่องยนต์กับใบพัด"),
                    step("Send an analog redstone signal (0–15) into its side.", "ป้อนสัญญาณเรดสโตนระดับ 0–15 เข้าทางด้านข้าง"),
                    step("Watch output RPM glide smoothly up and down as you slide the throttle.", "ดูรอบหมุนค่อยๆ ไต่ขึ้นลงอย่างนุ่มนวลตามมือที่คุณเลื่อนคันเร่ง")
                ),
                List.of(
                    ing("Clutch", "คลัตช์ธรรมดา", "1x"),
                    ing("Brass Sheet", "แผ่นทองเหลือง", "2x"),
                    ing("Redstone Comparator", "ตัวเปรียบเทียบเรดสโตน", "1x")
                ),
                "analog-clutch", "brass", 22
            ),
            new SeedEntryData(
                "nameplate", EntryType.BLOCK, EntryCategory.PHYSICS,
                "Nameplate", "ป้ายชื่อเรือทองเหลือง",
                "Give your beloved ship an official gleaming name badge on the hull!",
                "ติดป้ายชื่อทองเหลืองสุดหรู ให้เรือเหาะลูกรักมีชื่อเท่ๆ ประจำตัว!",
                "Every great ship deserves a proud name like 'S.S. Pancake' or 'Sky Duck'! Bolt a brass Nameplate to the bow, type your title, and your contraption shows off its identity in style.",
                "เรือเจ๋งๆ ทุกลำต้องมีชื่อเท่ๆ อย่าง 'เรือเหาะหมูปิ้ง' หรือ 'เป็ดติดปีก'! แปะป้ายชื่อทองเหลืองที่หัวเรือ พิมพ์ชื่อลงไป แล้วโชว์ความเท่ให้โลกรู้ได้เลย",
                "Helps you spot which ship is which on radars and compasses too!",
                "ช่วยให้แยกชื่อเรือแต่ละลำบนเรดาร์และเข็มทิศได้ง่ายขึ้นด้วย!",
                List.of(
                    step("Place the Nameplate prominently on the front or side of your hull.", "แปะป้ายชื่อไว้เด่นๆ ที่หัวเรือหรือข้างลำเรือ"),
                    step("Right-click to type your ship's official name.", "คลิกขวาเพื่อพิมพ์ชื่อสุดเท่ประจำเรือ"),
                    step("Glue it to the hull so it flies everywhere with you!", "อย่าลืมทากาวติดตัวเรือไว้ด้วย จะได้บินไปด้วยกัน!")
                ),
                List.of(
                    ing("Brass Sheet", "แผ่นทองเหลือง", "2x"),
                    ing("Oak Sign", "ป้ายไม้โอ๊ค", "1x")
                ),
                "nameplate", "brass", 23
            )
        );
    }
}
