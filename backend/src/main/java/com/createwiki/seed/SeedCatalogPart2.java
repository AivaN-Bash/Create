package com.createwiki.seed;

import com.createwiki.model.EntryCategory;
import com.createwiki.model.EntryType;

import java.util.List;

import static com.createwiki.seed.SeedEntryData.ing;
import static com.createwiki.seed.SeedEntryData.step;

final class SeedCatalogPart2 {
    private SeedCatalogPart2() {}

    static List<SeedEntryData> entries() {
        return List.of(
            // === SENSORS (8) ===
            new SeedEntryData(
                "altitude-sensor", EntryType.BLOCK, EntryCategory.SENSORS,
                "Altitude Sensor", "เซนเซอร์วัดความสูง",
                "A sky-ruler that tells your ship 'Hey, we're high enough now!'",
                "ไม้บรรทัดวัดฟ้า คอยบอกเรือว่า 'เฮ้ สูงพอแล้วนะ!'",
                "Want your airship to automatically hover at cloud height while you make snacks? The Altitude Sensor checks how high up you are and sends a redstone signal when you cross your chosen height!",
                "อยากให้เรือเหาะลอยนิ่งที่ระดับก้อนเมฆอัตโนมัติระหว่างคุณไปหยิบขนมไหม? เซนเซอร์วัดความสูงจะคอยเช็กความสูงแล้วส่งสัญญาณเรดสโตนทันทีเมื่อถึงระดับที่ตั้งไว้!",
                "Wire it to your Hot Air Burner for a hands-free auto-hover balloon!",
                "ต่อเข้าเตาลมร้อนเพื่อทำระบบลอยนิ่งอัตโนมัติแบบไม่ต้องจับคันเร่ง!",
                List.of(
                    step("Place the Altitude Sensor anywhere inside your ship's control room.", "วางเซนเซอร์วัดความสูงไว้ตรงไหนก็ได้ในห้องควบคุม"),
                    step("Scroll its side dial to pick your target Y-level height.", "หมุนแป้นด้านข้างเพื่อตั้งความสูง Y ที่ต้องการ"),
                    step("Connect the redstone output to burners or Levitite controls.", "ต่อสายสัญญาณเรดสโตนไปยังเตาลมร้อนหรือระบบคุมแรงยก")
                ),
                List.of(
                    ing("Brass Casing", "โครงทองเหลือง", "1x"),
                    ing("Spyglass / Quartz", "กล้องส่องทางไกล / ควอตซ์", "1x"),
                    ing("Redstone Dust", "ผงเรดสโตน", "2x")
                ),
                "altitude-sensor", "cyan", 24
            ),
            new SeedEntryData(
                "velocity-sensor", EntryType.BLOCK, EntryCategory.SENSORS,
                "Velocity Sensor", "เซนเซอร์วัดความเร็ว",
                "A speedometer block that glows brighter the faster you zoom!",
                "บล็อกไมล์วัดความเร็ว ยิ่งซิ่งไว สัญญาณยิ่งแรง!",
                "Just like the speedometer on a bike or racecar, the Velocity Sensor feels how fast your contraption is rushing through the wind and turns that speed into redstone strength (0–15).",
                "เหมือนหน้าปัดวัดความเร็วบนรถแข่ง เซนเซอร์นี้จะวัดว่าเรือหรือรถของคุณวิ่งเร็วแค่ไหน แล้วแปลงเป็นสัญญาณเรดสโตนระดับ 0–15 ทันที",
                "Great for auto-closing landing gear once you pick up takeoff speed!",
                "เหมาะมากสำหรับสั่งพับล้อเก็บอัตโนมัติทันทีที่เครื่องบินเร่งความเร็วขึ้นฟ้า!",
                List.of(
                    step("Mount the Velocity Sensor facing forward along your ship's nose.", "วางเซนเซอร์หันไปด้านหน้าตามแนวหัวเรือ"),
                    step("Choose whether to measure total speed or one direction.", "เลือกว่าจะวัดความเร็วรวมหรือเฉพาะทิศทางที่กำหนด"),
                    step("Wire output to lamps, gauges, or automatic air-brakes.", "ต่อสายไปยังไฟเตือน หน้าปัด หรือระบบเบรคอัตโนมัติ")
                ),
                List.of(
                    ing("Brass Casing", "โครงทองเหลือง", "1x"),
                    ing("Speedometer", "มาตรวัดความเร็ว", "1x"),
                    ing("Redstone Torch", "คบเพลิงเรดสโตน", "1x")
                ),
                "velocity-sensor", "cyan", 25
            ),
            new SeedEntryData(
                "gimbal-sensor", EntryType.BLOCK, EntryCategory.SENSORS,
                "Gimbal Sensor", "เซนเซอร์วัดองศาเอียง",
                "Feels if your ship is tilting left, right, nose-up, or nose-down!",
                "คอยเช็กว่าเรือเอียงซ้าย เอียงขวา เชิดหัว หรือหัวทิ่มอยู่หรือเปล่า!",
                "Close your eyes and lean sideways — your inner ear tells you you're tilting! The Gimbal Sensor is your airship's inner ear, outputting signals so stabilizers can straighten you right back out.",
                "หลับตาแล้วลองเอียงตัวดูสิ หูชั้นในจะบอกเราทันทีว่ากำลังเอียง! เซนเซอร์วัดองศานี่แหละคือหูชั้นในของเรือเหาะ คอยส่งสัญญาณให้ระบบทรงตัวดึงเรือกลับมาตรงเป๊ะ",
                "Combine two Gimbal Sensors for full self-leveling autopilot!",
                "ใช้คู่กันสองตัวเพื่อสร้างระบบออโต้ไพลอตประคองลำอัตโนมัติ!",
                List.of(
                    step("Install the Gimbal Sensor flat and level near the ship's center.", "ติดเซนเซอร์วางราบตรงๆ ใกล้กึ่งกลางลำเรือ"),
                    step("Select pitch (nose up/down) or roll (left/right tilt) mode.", "เลือกโหมดวัดการเชิดหัว หรือวัดการเอียงซ้ายขวา"),
                    step("Route its signal to side thrusters or wing fins to auto-level.", "ต่อสัญญาณเข้าใบพัดข้างหรือปีกเพื่อปรับระดับอัตโนมัติ")
                ),
                List.of(
                    ing("Brass Casing", "โครงทองเหลือง", "1x"),
                    ing("Compass", "เข็มทิศ", "1x"),
                    ing("Electron Tube", "หลอดอิเล็กตรอน", "1x")
                ),
                "gimbal-sensor", "cyan", 26
            ),
            new SeedEntryData(
                "optical-sensor", EntryType.BLOCK, EntryCategory.SENSORS,
                "Optical Sensor", "เซนเซอร์ตาเหยี่ยวเลเซอร์",
                "A polite little eyeball that spots walls or ground before you bump into them!",
                "ดวงตาจิ๋วแสนรู้ คอยมองหาภูเขาหรือพื้นดินก่อนที่คุณจะบินไปชน!",
                "Point the Optical Sensor down or forward and it shoots an invisible measuring beam. The closer a mountain or runway gets, the stronger its redstone beep — instant parking radar!",
                "หันเซนเซอร์ตาเหยี่ยวลงพื้นหรือไปข้างหน้า มันจะยิงลำแสงวัดระยะล่องหน ยิ่งใกล้ภูเขาหรือรันเวย์ สัญญาณยิ่งแรง กลายเป็นเรดาร์ช่วยจอดสุดล้ำ!",
                "Point one straight down so your landing lights turn on automatically near the ground.",
                "หันลงพื้นหนึ่งตัวเพื่อให้ไฟลงจอดเปิดเองอัตโนมัติเมื่อเข้าใกล้พื้นดิน",
                List.of(
                    step("Mount the Optical Sensor on the nose or belly facing open air.", "ติดเซนเซอร์ไว้ที่หัวเรือหรือใต้ท้องเรือ หันออกทางโล่ง"),
                    step("Set detection range using the side tuning panel.", "ตั้งระยะตรวจจับที่แผงปรับด้านข้าง"),
                    step("Hook up an alarm bell or auto-brake clutch for crash-free flying!", "ต่อเข้ากระดิ่งเตือนหรือคลัตช์เบรคอัตโนมัติ บินสบายไร้ชน!")
                ),
                List.of(
                    ing("Brass Casing", "โครงทองเหลือง", "1x"),
                    ing("Amethyst Shard", "เศษอเมทิสต์", "1x"),
                    ing("Observer", "บล็อกตรวจจับ", "1x")
                ),
                "optical-sensor", "cyan", 27
            ),
            new SeedEntryData(
                "aeronautics-compass", EntryType.BLOCK, EntryCategory.SENSORS,
                "Aeronautics Compass", "เข็มทิศนักบินลอยฟ้า",
                "A glowing brass compass that always knows North — even while spinning mid-air!",
                "เข็มทิศทองเหลืองเรืองแสง รู้ทิศเหนือตลอดเวลาแม้เรือกำลังหมุนกลางฟ้า!",
                "Normal compasses get confused on moving ships, but the Aeronautics Compass spins smoothly with your cockpit and points true North (or toward your home beacon) so you never lose your base in the clouds!",
                "เข็มทิศธรรมดามักมึนเมื่ออยู่บนเรือที่ขยับได้ แต่เข็มทิศนักบินลอยฟ้าหมุนตามห้องคนขับได้แม่นยำ ชี้ทิศเหนือหรือบ้านของคุณเสมอ ไม่มีหลงทางกลางเมฆแน่นอน!",
                "Also sends a directional redstone signal for auto-heading autopilots.",
                "ส่งสัญญาณทิศทางเป็นเรดสโตนเอาไปทำระบบบินล็อกทิศได้ด้วย",
                List.of(
                    step("Place the Aeronautics Compass right on your dashboard.", "วางเข็มทิศไว้ตรงแผงคอนโซลหน้านักบิน"),
                    step("Optional: right-click a Lodestone to lock it onto your home dock.", "เลือกคลิกขวาที่โลดสโตนเพื่อล็อกเป้าหมายกลับท่าเรือบ้านได้"),
                    step("Follow the gleaming needle home whenever the sun sets!", "ขับตามเข็มสีทองกลับบ้านได้สบายๆ ยามพระอาทิตย์ตก!")
                ),
                List.of(
                    ing("Brass Ring", "วงแหวนทองเหลือง", "2x"),
                    ing("Compass", "เข็มทิศ", "1x"),
                    ing("Glow Ink Sac", "ถุงหมึกเรืองแสง", "1x")
                ),
                "aeronautics-compass", "cyan", 28
            ),
            new SeedEntryData(
                "redstone-inductor", EntryType.BLOCK, EntryCategory.SENSORS,
                "Redstone Inductor", "ขดลวดเรดสโตนลดกระตุก",
                "Smooths jittery redstone into silky gentle ramps — no jerky ship motions!",
                "แปลงสัญญาณเรดสโตนกระตุกๆ ให้ค่อยๆ ไต่ขึ้นลงเนียนกริบ เรือไม่สะบัด!",
                "Imagine flipping a light switch and watching the brightness fade up softly instead of flashing. The Redstone Inductor smooths sudden on/off signals so wings, engines, and thrusters move like butter!",
                "นึกภาพเปิดสวิตช์ไฟแล้วไฟค่อยๆ สว่างขึ้นช้าๆ ไม่กระพริบพรึ่บ ขดลวดเรดสโตนจะทำให้สัญญาณเปิดปิดค่อยๆ ไต่ระดับ ช่วยให้ปีกและเครื่องยนต์ทำงานนุ่มเหมือนเนย!",
                "Essential for gentle smooth autopilot corrections that don't wobble.",
                "ของมันต้องมีสำหรับออโต้ไพลอตที่นิ่งนวล ไม่ส่ายไปมา",
                List.of(
                    step("Place the Redstone Inductor between a sensor/switch and your motor.", "วางขดลวดเรดสโตนคั่นกลางระหว่างเซนเซอร์กับมอเตอร์"),
                    step("Adjust ramp speed on the side dial to choose how smooth it glides.", "ปรับความนุ่มนวลที่แป้นด้านข้าง"),
                    step("Enjoy silky acceleration without snapping your passengers' necks!", "สนุกกับการเร่งเครื่องสุดนิ่ม ไม่กระชากผู้โดยสารหลังติดเบาะ!")
                ),
                List.of(
                    ing("Copper Coil", "ขดลวดทองแดง", "3x"),
                    ing("Redstone Dust", "ผงเรดสโตน", "2x"),
                    ing("Brass Sheet", "แผ่นทองเหลือง", "1x")
                ),
                "redstone-inductor", "cyan", 29
            ),
            new SeedEntryData(
                "redstone-accumulator", EntryType.BLOCK, EntryCategory.SENSORS,
                "Redstone Accumulator", "แบตจำค่าเรดสโตน",
                "Remembers and adds up nudges — tap up to climb, tap down to dip!",
                "บล็อกจำค่าบวกลบ กดเพิ่มทีละนิดเพื่อไต่ระดับ กดลดทีละหน่อยเพื่อร่อนลง!",
                "Think of a TV volume button: press '+' to nudge it louder, press '-' to nudge it softer, and it stays right where you left it! The Redstone Accumulator does that for ship altitude, trim, and cruise control.",
                "นึกถึงปุ่มเพิ่มลดเสียงทีวี กด '+' ก็ค่อยๆ ดังขึ้น กด '-' ก็เบาลง แล้วค้างค่านั้นไว้เลย! แบตจำค่าเรดสโตนทำแบบนั้นให้ระบบล็อกความสูงหรือครูซคอนโทรลของเรือ",
                "Build a 2-button 'Cruise Control' on your steering console in 10 seconds!",
                "ทำระบบล็อกความเร็ว 2 ปุ่มบนแผงควบคุมได้ใน 10 วินาที!",
                List.of(
                    step("Wire your '+' button into the add side and '-' button into the subtract side.", "ต่อปุ่ม '+' เข้าด้านบวก และปุ่ม '-' เข้าด้านลบ"),
                    step("Connect the front output to your Analog Clutch or Hot Air Burner.", "ต่อสายออกด้านหน้าเข้าคลัตช์หรือเตาลมร้อน"),
                    step("Tap to dial in the exact trim level and let it hold hands-free!", "กดปรับค่าทีละคลิกแล้วปล่อยมือให้เครื่องจำค่าไว้ได้เลย!")
                ),
                List.of(
                    ing("Redstone Comparator", "ตัวเปรียบเทียบเรดสโตน", "2x"),
                    ing("Brass Casing", "โครงทองเหลือง", "1x"),
                    ing("Quartz", "ควอตซ์", "2x")
                ),
                "redstone-accumulator", "cyan", 30
            ),
            new SeedEntryData(
                "modulating-linked-controller", EntryType.BLOCK, EntryCategory.SENSORS,
                "Modulating Linked Controller", "รีโมตไร้สายปรับระดับได้",
                "Wireless pilot remote that sends smooth variable power, not just on/off!",
                "จอยรีโมตไร้สาย ส่งสัญญาณปรับความแรงละเอียดได้ ไม่ใช่แค่เปิดกับปิด!",
                "A normal Linked Controller is like banging piano keys all-or-nothing. The Modulating Linked Controller lets you wirelessly steer smooth variable speeds across your entire ship with zero messy redstone spaghetti!",
                "รีโมตธรรมดาเหมือนกดคีย์บอร์ดแรงสุดอย่างเดียว แต่รุ่นปรับระดับได้ช่วยให้คุณคุมความเร็ว คุมมุมปีก และคุมเครื่องยนต์แบบไร้สายได้เนียนกริบ ไม่มีสายเรดสโตนพันกันรกเรือ!",
                "Set unique item frequencies in the slots so multiple ships never hijack each other.",
                "ตั้งรหัสไอเทมเฉพาะช่องให้เรือแต่ละลำ จะได้ไม่แย่งสัญญาณกัน",
                List.of(
                    step("Bind each wireless channel using two item icons in the slots.", "ตั้งช่องสัญญาณไร้สายด้วยการใส่ไอเทมคู่ในช่อง"),
                    step("Place matching Redstone Links on engines, rudders, or vents.", "ติดตัวรับสัญญาณเรดสโตนไว้ที่เครื่องยนต์ หางเสือ หรือท่อพ่น"),
                    step("Hold or mount at the helm to fly cleanly with zero tangled wires!", "ถือหรือวางที่พวงมาลัยเพื่อคุมทุกอย่างแบบไร้สายสุดเนี้ยบ!")
                ),
                List.of(
                    ing("Linked Controller", "รีโมตลิงก์ธรรมดา", "1x"),
                    ing("Electron Tube", "หลอดอิเล็กตรอน", "2x"),
                    ing("Brass Sheet", "แผ่นทองเหลือง", "2x")
                ),
                "modulating-linked-controller", "cyan", 31
            ),

            // === OFFROAD (4) ===
            new SeedEntryData(
                "wheel-mount", EntryType.BLOCK, EntryCategory.OFFROAD,
                "Wheel Mount", "ซุ้มล้อและเพลาขับ",
                "The sturdy metal ankle that connects spinning power to your car's tires.",
                "ข้อเท้าเหล็กสุดแกร่ง ส่งแรงหมุนจากเครื่องยนต์ลงสู่ยางรถยนต์",
                "Every off-road buggy needs strong ankles! Bolt four Wheel Mounts onto your chassis, hook shafts into the back, snap tires onto the outside, and your blocky car is ready to roll over hills!",
                "รถลุยป่าทุกคันต้องมีช่วงล่างแกร่งๆ! ขันน็อตซุ้มล้อทั้งสี่มุมเข้ากับตัวถัง ต่อเพลาจากเครื่องยนต์เข้าด้านหลัง ใส่ยางด้านนอก แค่นี้รถบล็อกก็พร้อมซิ่งข้ามเนินแล้ว!",
                "Pair front Wheel Mounts with Swivel Bearings so your car turns tight corners.",
                "จับคู่ซุ้มล้อหน้ากับข้อต่อหมุนอิสระเพื่อให้รถหักเลี้ยวโค้งแคบได้เฉียบ",
                List.of(
                    step("Attach 4 Wheel Mounts symmetrically along the bottom sides of your chassis.", "ติดซุ้มล้อ 4 มุมให้สมดุลที่ด้านข้างล่างของตัวถัง"),
                    step("Feed spinning shaft power from your Portable Engine into the drive wheels.", "ส่งแรงหมุนจากเครื่องยนต์พกพาเข้าไปยังล้อขับเคลื่อน"),
                    step("Click Offroad Tires onto each Wheel Mount hub.", "คลิกใส่ยางออฟโรดลงบนดุมของซุ้มล้อแต่ละข้าง")
                ),
                List.of(
                    ing("Andesite Casing", "โครงแอนดีไซต์", "1x"),
                    ing("Shaft", "เพลาหมุน", "1x"),
                    ing("Iron Sheet", "แผ่นเหล็ก", "3x")
                ),
                "wheel-mount", "amber", 32
            ),
            new SeedEntryData(
                "offroad-tires", EntryType.BLOCK, EntryCategory.OFFROAD,
                "Offroad Tires", "ยางออฟโรดดอกลึก",
                "Chunky bouncy rubber wheels that climb stairs, mud, and mountains!",
                "ยางเส้นโตดอกลึกเด้งดึ๋ง ปีนบันได ลุยโคลน ไต่ภูเขาได้หมด!",
                "Little wooden wheels get stuck on a single dirt block — not these chunky monsters! Offroad Tires grip tight and bounce cleanly over bumpy terrain so you can cruise across biomes at top speed.",
                "ล้อเล็กๆ มักติดก้อนดินก้อนเดียวก็ไปไม่เป็น แต่ยางออฟโรดดอกลึกพวกนี้เกาะถนนหนึบและปีนเนินดินขรุขระได้สบาย ซิ่งข้ามไบโอมได้แบบไม่สะดุด!",
                "Larger tire setups give higher ground clearance for crossing rivers and boulders.",
                "ยางยิ่งใหญ่ ใต้ท้องรถยิ่งสูง ลุยข้ามลำธารและก้อนหินได้สบาย",
                List.of(
                    step("Craft 4 matching Offroad Tires for balanced grip.", "คราฟต์ยางออฟโรด 4 เส้นให้ขนาดเท่ากัน"),
                    step("Snap each tire onto a mounted Wheel Mount hub.", "สวมยางแต่ละเส้นเข้ากับซุ้มล้อที่ติดตั้งไว้"),
                    step("Add Torsion Springs on the axles for extra bouncy hill climbing!", "ติดสปริงบิดเพิ่มที่เพลาเพื่อให้วิ่งขึ้นเขาได้นุ่มเด้งสุดๆ!")
                ),
                List.of(
                    ing("Kelp / Rubber Compound", "สาหร่ายอบ / ยางดำ", "6x"),
                    ing("Iron Rim", "ล้อแม็กเหล็ก", "1x")
                ),
                "offroad-tires", "amber", 33
            ),
            new SeedEntryData(
                "borehead-bearing", EntryType.BLOCK, EntryCategory.OFFROAD,
                "Borehead Bearing", "แกนหมุนหัวเจาะอุโมงค์",
                "Heavy-duty spinning nose hub built to spin giant rock-munching wheels.",
                "หัวเพลาเกรดหนัก ออกแบบมาเพื่อปั่นล้อเจาะภูเขาขนาดยักษ์โดยเฉพาะ",
                "Normal bearings would shiver trying to chew through solid granite! The Borehead Bearing is extra-beefy so you can bolt massive Rockcutting Wheels to the front of a mobile tunnel-boring truck.",
                "แกนหมุนทั่วไปเจอหินแกรนิตแข็งๆ คงสั่นเป็นเจ้าเข้า แต่แกนหมุนหัวเจาะอุโมงค์เสริมเหล็กมาหนาเป็นพิเศษ เอาไว้ติดล้อเจาะหินยักษ์หน้ารถขุดอุโมงค์โดยเฉพาะ!",
                "Put chests and chutes behind it so mined stone pops straight into storage.",
                "วางกล่องเก็บของไว้ด้านหลัง หินที่ขุดได้จะไหลเข้าคลังอัตโนมัติ",
                List.of(
                    step("Mount the Borehead Bearing right on the armored front nose of your rig.", "ติดแกนหัวเจาะไว้ตรงหน้าสุดของรถขุดหุ้มเกราะ"),
                    step("Feed high-torque rotational power from your onboard engine.", "ป้อนแรงบิดสูงจากเครื่องยนต์บนรถเข้าด้านหลัง"),
                    step("Attach Rockcutting Wheels and drive straight into the mountainside!", "ติดล้อเจาะหินแล้วขับพุ่งเจาะทะลุภูเขาได้เลย!")
                ),
                List.of(
                    ing("Brass Casing", "โครงทองเหลือง", "2x"),
                    ing("Iron Block", "บล็อกเหล็ก", "1x"),
                    ing("Mechanical Bearing", "ตลับลูกปืนกลไก", "1x")
                ),
                "borehead-bearing", "amber", 34
            ),
            new SeedEntryData(
                "rockcutting-wheel", EntryType.BLOCK, EntryCategory.OFFROAD,
                "Rockcutting Wheel", "ล้อใบเลื่อยเจาะหิน",
                "Giant toothed mining wheel that eats tunnels right through mountains!",
                "ล้อฟันเลื่อยยักษ์ เคี้ยวหินทะลุภูเขาเป็นอุโมงค์ในพริบตา!",
                "Why mine with a tiny pickaxe when your truck can chomp a highway through a mountain? Snap Rockcutting Wheels onto a Borehead Bearing and watch stone, deepslate, and ores crumble into loot!",
                "จะขุดด้วยอีเตอร์ทีละก้อนทำไมในเมื่อรถคุณเคี้ยวภูเขาเป็นถนนทางด่วนได้? ติดล้อใบเลื่อยเจาะหินเข้ากับแกนหัวเจาะ แล้วดูหินและแร่แตกกระจายเข้ากระเป๋า!",
                "Drive slowly through deepslate so the wheel finishes chewing cleanly.",
                "ค่อยๆ ขับช้าๆ ตอนเจอหินดีปสเลตเพื่อให้ใบเลื่อยเคี้ยวได้เนียนกริบ",
                List.of(
                    step("Mount Rockcutting Wheels onto the front of a Borehead Bearing.", "ติดล้อใบเลื่อยเจาะหินไว้ด้านหน้าแกนหัวเจาะ"),
                    step("Spin up the borehead before touching the rock face.", "ปั่นหัวเจาะให้หมุนเต็มรอบก่อนขับเข้าชนหน้าผาหิน"),
                    step("Collect mined blocks automatically into onboard vaults or chests!", "เก็บหินและแร่ที่ขุดได้เข้าตู้เซฟบนรถแบบอัตโนมัติ!")
                ),
                List.of(
                    ing("Iron Ingot", "แท่งเหล็ก", "6x"),
                    ing("Andesite Alloy", "โลหะผสมแอนดีไซต์", "4x"),
                    ing("Mechanical Drill Core", "แกนสว่านกล", "1x")
                ),
                "rockcutting-wheel", "amber", 35
            ),

            // === STARTER FARMS (3) ===
            new SeedEntryData(
                "ez-iron-farm", EntryType.FARM, EntryCategory.STARTER_FARM,
                "EZ Iron Farm", "ฟาร์มเหล็กสุดง่าย (ล้างกรวด)",
                "Turn endless free cobblestone into unlimited Iron Nuggets & Flint!",
                "เสกหินกรวดฟรีไม่จำกัด ให้กลายเป็นนักเก็ตเหล็กและหินเหล็กไฟแบบไม่รู้จบ!",
                "No villagers or scary zombies required! Just make free cobblestone with water + lava, crush it into gravel with a Millstone, and wash the gravel with a fan blowing through water. Poof — free Iron Nuggets all day!",
                "ไม่ต้องง้อชาวบ้านหรือล่อซอมบี้ให้ยุ่งยาก! แค่ปั๊มหินคอบเบิลสโตนด้วยน้ำ+ลาวา บดเป็นกรวดด้วยโม่หิน แล้วเอาพัดลมเป่าผ่านน้ำล้างกรวด ปิ๊ง! ได้นักเก็ตเหล็กฟรีๆ ไหลมาทั้งวัน!",
                "Hook a Mechanical Press with a Basin at the end to pack nuggets straight into shiny Iron Ingots!",
                "ต่อเครื่องปั๊มกับอ่างผสมไว้ปลายสาย เพื่ออัดนักเก็ตเป็นแท่งเหล็กอัตโนมัติทันที!",
                List.of(
                    step("Build a mini Cobblestone Generator (1 Lava + 1 Water + Mechanical Drill).", "สร้างเครื่องปั๊มหินจิ๋วด้วยลาวา 1 น้ำ 1 และสว่านกล 1 ตัว"),
                    step("Drop cobblestone into a Millstone (or Crushing Wheels) to turn it into Gravel.", "ส่งหินคอบเบิลลงโม่หิน (หรือล้อบด) เพื่อบดให้กลายเป็นกรวด"),
                    step("Belt the Gravel in front of an Encased Fan blowing through Water to wash it.", "ส่งกรวดผ่านหน้าพัดลมที่เป่าทะลุน้ำเพื่อล้างกรวด"),
                    step("Filter Iron Nuggets into a chest (and compost or store bonus Flint)!", "กรองนักเก็ตเหล็กเก็บเข้ากล่อง พร้อมเก็บหินเหล็กไฟเป็นของแถม!")
                ),
                List.of(
                    ing("Water Wheel", "กังหันน้ำ", "2x"),
                    ing("Mechanical Drill", "สว่านกล", "1x"),
                    ing("Millstone", "โม่หิน", "1x"),
                    ing("Encased Fan", "พัดลมหุ้มกรอบ", "1x"),
                    ing("Mechanical Belt & Funnel", "สายพานและกรวย", "4x")
                ),
                "ez-iron-farm", "emerald", 36
            ),
            new SeedEntryData(
                "ez-andesite-farm", EntryType.FARM, EntryCategory.STARTER_FARM,
                "EZ Andesite Farm", "ฟาร์มแอนดีไซต์สุดง่าย",
                "Unlimited Andesite Alloy factory — the lifeblood of every Create workshop!",
                "โรงงานโลหะผสมแอนดีไซต์ไร้ขีดจำกัด วัตถุดิบหลักของสายเครื่องจักร Create!",
                "Running out of Andesite Alloy slows down every project! This tiny machine cooks Cobblestone into smooth Andesite (or mines bedrock-level generators) and mixes it with your EZ Iron Nuggets inside a Mechanical Mixer to print endless Andesite Alloy.",
                "แอนดีไซต์หมดทีไรโปรเจกต์สะดุดทุกที! เครื่องจิ๋วนี้จะผลิตหินแอนดีไซต์ (จากเครื่องปั๊มหิน+ลาวา หรือผสมกรวด+ฟลินต์+ลาวา) แล้วส่งลงอ่างปั่นรวมกับนักเก็ตเหล็ก ปั๊มโลหะผสมแอนดีไซต์ใช้ฟรีตลอดชีพ!",
                "Connect this right beside your EZ Iron Farm so iron nuggets feed straight into the mixer!",
                "สร้างติดกับฟาร์มเหล็กเลย นักเก็ตเหล็กจะได้ไหลเข้าอ่างผสมอัตโนมัติ!",
                List.of(
                    step("Make infinite Cobblestone and Flint from a mini drill + millstone loop.", "ผลิตหินคอบเบิลและหินเหล็กไฟจากลูปสว่าน+โม่หิน"),
                    step("Combine Gravel + Flint + Lava in a Basin with a Mechanical Press to form Andesite.", "อัดกรวด + หินเหล็กไฟ + ลาวาในอ่างด้วยเครื่องปั๊มเพื่อสร้างหินแอนดีไซต์"),
                    step("Feed Andesite + Iron Nuggets into a Mechanical Mixer over a Basin.", "ป้อนหินแอนดีไซต์ + นักเก็ตเหล็กเข้าอ่างปั่นที่มีเครื่องตีผสม"),
                    step("Output fresh Andesite Alloy straight into a storage barrel!", "ส่งโลหะผสมแอนดีไซต์สดใหม่ไหลลงถังเก็บของทันที!")
                ),
                List.of(
                    ing("Mechanical Press", "เครื่องปั๊มเหล็ก", "1x"),
                    ing("Mechanical Mixer", "เครื่องตีผสม", "1x"),
                    ing("Basin", "อ่างผสม", "2x"),
                    ing("Water Wheel", "กังหันน้ำ", "3x"),
                    ing("Mechanical Belt", "สายพานลำเลียง", "4x")
                ),
                "ez-andesite-farm", "emerald", 37
            ),
            new SeedEntryData(
                "ez-brass-farm", EntryType.FARM, EntryCategory.STARTER_FARM,
                "EZ Brass Farm", "ฟาร์มทองเหลืองสุดง่าย",
                "Cook Copper + Zinc over a happy Blaze Burner to unlock golden Brass tech!",
                "ต้มทองแดง + สังกะสีบนเตาเบลซ เพื่อปลดล็อกเทคโนโลยีทองเหลืองสุดล้ำ!",
                "Ready for smart propellers, computers, and airship sensors? Brass is just warm soup made from 1 Copper Ingot + 1 Zinc Ingot stirred by a Mechanical Mixer over a Blaze Burner! Toss in fuel and watch gleaming Brass Ingots pop out.",
                "พร้อมอัปเกรดสู่ใบพัดอัจฉริยะและเซนเซอร์เรือเหาะหรือยัง? ทองเหลืองทำง่ายเหมือนต้มซุป แค่โยนแท่งทองแดง 1 + แท่งสังกะสี 1 ลงอ่าง แล้วใช้เครื่องปั่นบนเตาเบลซ เติมถ่านปุ๊บ แท่งทองเหลืองแวววาวเด้งออกมาทันที!",
                "Catch a Blaze by right-clicking one in a Nether Fortress with an Empty Blaze Burner!",
                "จับน้องเบลซได้ง่ายๆ แค่ถือเตาเบลซเปล่าไปคลิกขวาใส่เบลซในป้อมเนเธอร์!",
                List.of(
                    step("Place a Blaze Burner on the floor and put a Basin directly on top.", "วางเตาเบลซบนพื้นแล้ววางอ่างผสมซ้อนด้านบนพอดี"),
                    step("Hang a Mechanical Mixer 2 blocks above the Basin and spin it at 32+ RPM.", "แขวนเครื่องตีผสมสูงเหนืออ่าง 2 บล็อก แล้วปั่นให้แรงเกิน 32 RPM"),
                    step("Feed equal Copper Ingots + Zinc Ingots into the Basin and give the Blaze coal.", "ใส่แท่งทองแดงและแท่งสังกะสีเท่าๆ กันลงอ่าง แล้วป้อนถ่านให้เตาเบลซ"),
                    step("Attach a Brass or Andesite Funnel on the side to pull gleaming Brass Ingots out!", "ติดกรวยข้างอ่างเพื่อดูดแท่งทองเหลืองสำเร็จรูปเข้ากล่องเก็บ!")
                ),
                List.of(
                    ing("Blaze Burner", "เตาเบลซ", "1x"),
                    ing("Basin", "อ่างผสม", "1x"),
                    ing("Mechanical Mixer", "เครื่องตีผสม", "1x"),
                    ing("Large Cogwheel & Shaft", "เฟืองใหญ่และเพลา", "4x"),
                    ing("Copper & Zinc Ingots", "แท่งทองแดงและสังกะสี", "16x")
                ),
                "ez-brass-farm", "emerald", 38
            ),

            // === STARTER BUILDS (2) ===
            new SeedEntryData(
                "basic-airship-build", EntryType.BUILD, EntryCategory.STARTER_BUILD,
                "Basic Starter Airship", "เรือเหาะเริ่มต้นสุดคลาสสิก",
                "Your very first 5-minute flying sky-boat — cozy, steady, impossible to mess up!",
                "เรือเหาะลำแรกที่ต่อเสร็จใน 5 นาที ขับง่าย นิ่งสนิท มือใหม่ต่อตามได้เป๊ะ!",
                "Let's build your very first real airship! Picture a cute wooden boat underneath, a fluffy Hot Air Envelope balloon floating right on top, a Portable Engine + Wooden Propeller on the back, and a Steering Wheel up front. Glue it, wake the Physics Assembler, and sail into the sunset!",
                "มาต่อเรือเหาะลำแรกกัน! จินตนาการเรือไม้ลำน้อยอยู่ด้านล่าง มีลูกโป่งผ้าใบลมร้อนพองๆ ลอยอยู่ด้านบน ติดเครื่องยนต์พกพากับใบพัดไม้ไว้ท้ายเรือ แล้ววางพวงมาลัยด้านหน้า ทากาว กดแท่นประกอบร่างฟิสิกส์ แล้วออกบินสู่ขอบฟ้าได้เลย!",
                "Keep your boat light (wood planks & fences!) so even a single Hot Air Burner lifts you effortlessly.",
                "ใช้วัสดุเบาๆ อย่างแผ่นไม้และรั้วไม้ แค่เตาลมร้อนตัวเดียวก็ยกเรือขึ้นฟ้าได้สบายปรื๋อ",
                List.of(
                    step("Build a 5×9 wooden deck 1 block above the ground and add a Seat + Steering Wheel + Throttle Lever.", "ต่อดาดฟ้าไม้ขนาด 5×9 ลอยเหนือพื้น 1 บล็อก วางเก้าอี้ พวงมาลัย และคันเร่ง"),
                    step("Place a Portable Engine at the back wired to a Propeller Bearing + Wooden Propellers.", "วางเครื่องยนต์พกพาท้ายเรือ ต่อเพลาเข้าแกนใบพัดและใบพัดไม้"),
                    step("Build a hollow Hot Air Envelope balloon 4 blocks above the deck with a Hot Air Burner below its opening.", "สร้างลูกโป่งผ้าใบกลวงเหนือดาดฟ้า 4 บล็อก โดยมีเตาลมร้อนวางตรงปากลูกโป่ง"),
                    step("Glue every block with Honey/Super Glue, attach a Physics Assembler, power it — and FLY!", "ทากาวเชื่อมทุกบล็อกให้ครบ ติดแท่นประกอบร่างฟิสิกส์ กดเปิดสวิตช์ — ทะยานขึ้นฟ้าได้เลย!")
                ),
                List.of(
                    ing("Physics Assembler", "แท่นประกอบร่างฟิสิกส์", "1x"),
                    ing("Hot Air Envelope + Burner", "ผ้าใบลูกโป่ง + เตาลมร้อน", "24x + 1x"),
                    ing("Portable Engine + Propeller", "เครื่องยนต์พกพา + ใบพัดไม้", "1x + 4x"),
                    ing("Seat + Steering Wheel + Throttle", "เก้าอี้ + พวงมาลัย + คันเร่ง", "1x set"),
                    ing("Honey Glue / Super Glue", "กาวน้ำผึ้ง / ซุปเปอร์กลู", "1x")
                ),
                "basic-airship-build", "vermilion", 39
            ),
            new SeedEntryData(
                "basic-car-build", EntryType.BUILD, EntryCategory.STARTER_BUILD,
                "Basic Offroad Car", "รถซิ่งออฟโรดเริ่มต้น",
                "A bouncy 4-wheel adventure buggy that climbs hills and zooms across plains!",
                "รถบักกี้ 4 ล้อสุดเด้ง ปีนเนินไต่เขา ซิ่งข้ามทุ่งหญ้ามันส์สะใจ!",
                "Want to tear across the Overworld on four chunky tires? Build a flat 3×7 wooden or iron chassis, snap four Wheel Mounts + Offroad Tires on the corners, hook your Portable Engine to the rear axle, and add Swivel Bearings on the front two wheels for crisp steering!",
                "อยากซิ่งข้ามโลกบนยางออฟโรด 4 ล้อไหม? แค่ต่อตัวถังแบนขนาด 3×7 ติดซุ้มล้อกับยางออฟโรด 4 มุม ต่อเครื่องยนต์พกพาเข้าเพลาล้อหลัง และติดข้อต่อหมุนที่ล้อหน้าทั้งสองข้างเพื่อหักเลี้ยวสุดคม!",
                "Add a Chest on the trunk so your buggy doubles as a mobile mining loot truck!",
                "วางกล่องเก็บของไว้ท้ายรถ แปลงร่างเป็นรถกระบะขนแร่เคลื่อนที่ได้ทันที!",
                List.of(
                    step("Build a 3×7 chassis 1 block above flat grass so it won't glue to the ground.", "ต่อตัวถังขนาด 3×7 สูงจากพื้น 1 บล็อกเพื่อไม่ให้กาวติดพื้นหญ้า"),
                    step("Mount 2 driven Wheel Mounts at the rear and 2 Swivel-mounted Wheel Mounts at the front, all with Offroad Tires.", "ติดซุ้มล้อขับเคลื่อน 2 ข้างด้านหลัง และซุ้มล้อเลี้ยวบนข้อต่อหมุน 2 ข้างด้านหน้า พร้อมใส่ยางออฟโรด"),
                    step("Place a Portable Engine feeding the rear axle, plus Seat + Steering Wheel + Throttle Lever.", "วางเครื่องยนต์พกพาส่งแรงไปล้อหลัง พร้อมติดเก้าอี้ พวงมาลัย และคันเร่ง"),
                    step("Glue the chassis (keep moving wheel forks cleanly attached), trigger the Physics Assembler, and hit the gas!", "ทากาวตัวถังให้เรียบร้อย กดเปิดแท่นประกอบร่างฟิสิกส์ แล้วเหยียบคันเร่งซิ่งได้เลย!")
                ),
                List.of(
                    ing("Physics Assembler", "แท่นประกอบร่างฟิสิกส์", "1x"),
                    ing("Wheel Mount + Offroad Tires", "ซุ้มล้อ + ยางออฟโรด", "4x + 4x"),
                    ing("Swivel Bearing", "ข้อต่อหมุนอิสระ (ล้อหน้า)", "2x"),
                    ing("Portable Engine", "เครื่องยนต์พกพา", "1x"),
                    ing("Seat + Steering Wheel + Throttle", "เก้าอี้ + พวงมาลัย + คันเร่ง", "1x set")
                ),
                "basic-car-build", "amber", 40
            )
        );
    }
}
