// ===== CONFIGURATION =====
const WHATSAPP_NUMBER = '85284100059';
const PHONE_DISPLAY = '+852 8410 0059';

// ===== PRODUCT DATA =====
const PRODUCTS = [
    // ========== 飞机杯 / Masturbators ==========
    { id: 1,  sku:'V01', name:'飞机杯（裸装）', nameEn:'Masturbator Cup (Bulk)', price:20.000, category:'masturbator', catName:'飞机杯', catNameEn:'Masturbators', emoji:'🥤', param:'双头手动', paramEn:'Double-ended Manual' },
    { id: 2,  sku:'V03', name:'伸缩旋转立式杯', nameEn:'Telescopic Rotating Cup', price:50.000, category:'masturbator', catName:'飞机杯', catNameEn:'Masturbators', emoji:'🥤', param:'单头电动', paramEn:'Single Motorized' },
    { id: 3,  sku:'V04', name:'飞机杯（立式双头电动）', nameEn:'Masturbator Cup (Dual Motor)', price:30.000, category:'masturbator', catName:'飞机杯', catNameEn:'Masturbators', emoji:'🥤', param:'立式双头电动', paramEn:'Dual Motorized' },
    { id: 4,  sku:'V05', name:'飞机杯（双头电动）', nameEn:'Masturbator Cup (Double Motor)', price:30.000, category:'masturbator', catName:'飞机杯', catNameEn:'Masturbators', emoji:'🥤', param:'双头电动', paramEn:'Double Motorized' },

    // ========== 震动棒 / Vibrators ==========
    { id: 5,  sku:'V07', name:'震动棒', nameEn:'Vibrator Wand', price:20.000, category:'vibrator', catName:'震动棒', catNameEn:'Vibrators', emoji:'🪄', param:'电动电池款', paramEn:'Battery Powered' },
    { id: 6,  sku:'V09', name:'粉色按摩棒', nameEn:'Pink Massager', price:25.000, category:'vibrator', catName:'震动棒', catNameEn:'Vibrators', emoji:'🪄', param:'充电款', paramEn:'Rechargeable' },
    { id: 7,  sku:'V10', name:'跳蛋APP震动款', nameEn:'APP Control Egg Vibrator', price:25.000, category:'vibrator', catName:'震动棒', catNameEn:'Vibrators', emoji:'🥚', param:'充电款', paramEn:'Rechargeable' },

    // ========== 肛塞 / Butt Plugs ==========
    { id: 8,  sku:'V11', name:'肛塞狐狸尾巴', nameEn:'Fox Tail Butt Plug', price:20.000, category:'butt-plug', catName:'肛塞', catNameEn:'Butt Plugs', emoji:'🦊', param:'', paramEn:'' },
    { id: 9,  sku:'V12', name:'金属肛塞（大/中/小）', nameEn:'Metal Butt Plug (L/M/S)', price:20.000, category:'butt-plug', catName:'肛塞', catNameEn:'Butt Plugs', emoji:'🔩', param:'三尺寸可选', paramEn:'3 Sizes Available' },
    { id:10,  sku:'V13', name:'遥控款无线肛塞', nameEn:'Remote Control Butt Plug', price:25.000, category:'butt-plug', catName:'肛塞', catNameEn:'Butt Plugs', emoji:'🎮', param:'充电款', paramEn:'Rechargeable' },
    { id:11,  sku:'V14', name:'360度旋转无线遥控肛塞', nameEn:'360° Rotating Remote Butt Plug', price:30.000, category:'butt-plug', catName:'肛塞', catNameEn:'Butt Plugs', emoji:'🔄', param:'充电款', paramEn:'Rechargeable' },
    { id:12,  sku:'V15', name:'震动伸缩遥控款', nameEn:'Vibrating Telescopic Remote', price:30.000, category:'butt-plug', catName:'肛塞', catNameEn:'Butt Plugs', emoji:'📳', param:'充电款', paramEn:'Rechargeable' },

    // ========== 阳具 / Dildos ==========
    { id:13,  sku:'V33', name:'手动阳具（袋装）肤色/黑色', nameEn:'Manual Dildo (Skin/Black)', price:30.000, category:'dildo', catName:'阳具', catNameEn:'Dildos', emoji:'🍆', param:'310×60mm', paramEn:'310×60mm' },
    { id:14,  sku:'V34', name:'电动震动穿戴阳具', nameEn:'Electric Vibrating Strap-on', price:25.000, category:'dildo', catName:'阳具', catNameEn:'Dildos', emoji:'🍆', param:'185×35mm', paramEn:'185×35mm' },
    { id:15,  sku:'V35', name:'无线伸缩加温振动阳具', nameEn:'Wireless Heating Telescopic Dildo', price:30.000, category:'dildo', catName:'阳具', catNameEn:'Dildos', emoji:'🍆', param:'220×40mm 肤色', paramEn:'220×40mm Skin' },
    { id:16,  sku:'V36', name:'手动阳具（袋装）肤色', nameEn:'Manual Dildo (Skin)', price:35.000, category:'dildo', catName:'阳具', catNameEn:'Dildos', emoji:'🍆', param:'360×46mm', paramEn:'360×46mm' },

    // ========== 穿戴 / Wearables ==========
    { id:17,  sku:'V30', name:'穿阳裤实心吊', nameEn:'Strap-on Pants (Solid)', price:50.000, category:'wearable', catName:'穿戴', catNameEn:'Wearables', emoji:'👖', param:'140×40mm', paramEn:'140×40mm' },
    { id:18,  sku:'V31', name:'穿阳裤空心吊', nameEn:'Strap-on Pants (Hollow)', price:50.000, category:'wearable', catName:'穿戴', catNameEn:'Wearables', emoji:'👖', param:'140×40mm', paramEn:'140×40mm' },
    { id:19,  sku:'V38', name:'牛郎套（逼款）', nameEn:'Male Sleeve (Vagina Type)', price:30.000, category:'wearable', catName:'穿戴', catNameEn:'Wearables', emoji:'🕳️', param:'220×50mm', paramEn:'220×50mm' },
    { id:20,  sku:'V39', name:'穿戴空心套肤色', nameEn:'Hollow Strap-on (Skin)', price:20.000, category:'wearable', catName:'穿戴', catNameEn:'Wearables', emoji:'🧴', param:'180×40mm', paramEn:'180×40mm' },
    { id:21,  sku:'V51', name:'穿戴式花蝴蝶', nameEn:'Butterfly Wearable Vibrator', price:25.000, category:'wearable', catName:'穿戴', catNameEn:'Wearables', emoji:'🦋', param:'', paramEn:'' },

    // ========== 套类 / Sleeves & Rings ==========
    { id:22,  sku:'V17', name:'电动三角套', nameEn:'Electric Triangle Sleeve', price:25.000, category:'sleeve', catName:'套类', catNameEn:'Sleeves & Rings', emoji:'🔺', param:'磁吸充电', paramEn:'Magnetic Charge' },
    { id:23,  sku:'V19', name:'振动环', nameEn:'Vibrating Ring', price:25.000, category:'sleeve', catName:'套类', catNameEn:'Sleeves & Rings', emoji:'💍', param:'磁吸充电', paramEn:'Magnetic Charge' },
    { id:24,  sku:'V22', name:'硅胶套', nameEn:'Silicone Sleeve', price:20.000, category:'sleeve', catName:'套类', catNameEn:'Sleeves & Rings', emoji:'🔵', param:'四个装', paramEn:'4-Pack' },
    { id:25,  sku:'V23', name:'螺纹套', nameEn:'Textured Sleeve', price:20.000, category:'sleeve', catName:'套类', catNameEn:'Sleeves & Rings', emoji:'🌀', param:'两个装', paramEn:'2-Pack' },
    { id:26,  sku:'V24', name:'历久套-棕色', nameEn:'Durable Sleeve (Brown)', price:20.000, category:'sleeve', catName:'套类', catNameEn:'Sleeves & Rings', emoji:'🟤', param:'180×45mm', paramEn:'180×45mm' },
    { id:27,  sku:'V25', name:'肤色/黑色套', nameEn:'Skin/Black Sleeve', price:20.000, category:'sleeve', catName:'套类', catNameEn:'Sleeves & Rings', emoji:'⚫', param:'270×60mm', paramEn:'270×60mm' },
    { id:28,  sku:'V26', name:'黑色狼牙套', nameEn:'Black Wolf-Teeth Sleeve', price:20.000, category:'sleeve', catName:'套类', catNameEn:'Sleeves & Rings', emoji:'🐺', param:'175×50mm', paramEn:'175×50mm' },
    { id:29,  sku:'V27', name:'普通套', nameEn:'Standard Sleeve', price:20.000, category:'sleeve', catName:'套类', catNameEn:'Sleeves & Rings', emoji:'⭕', param:'165×35mm', paramEn:'165×35mm' },
    { id:30,  sku:'V28', name:'肉刺套', nameEn:'Nubby Sleeve', price:20.000, category:'sleeve', catName:'套类', catNameEn:'Sleeves & Rings', emoji:'🪸', param:'158×35mm', paramEn:'158×35mm' },
    { id:31,  sku:'V29', name:'毒龙套', nameEn:'Dragon Sleeve', price:20.000, category:'sleeve', catName:'套类', catNameEn:'Sleeves & Rings', emoji:'🐉', param:'195×38mm', paramEn:'195×38mm' },

    // ========== 起勃器 / Pumps ==========
    { id:32,  sku:'V20', name:'手动起勃器', nameEn:'Manual Pump', price:25.000, category:'pump', catName:'起勃器', catNameEn:'Pumps', emoji:'💪', param:'', paramEn:'' },
    { id:33,  sku:'V21', name:'电动起勃器', nameEn:'Electric Pump', price:30.000, category:'pump', catName:'起勃器', catNameEn:'Pumps', emoji:'🔋', param:'', paramEn:'' },

    // ========== 倒模 / Dolls & Hips ==========
    { id:34,  sku:'V41', name:'单头倒模', nameEn:'Single-hole Doll', price:20.000, category:'doll', catName:'倒模', catNameEn:'Dolls & Hips', emoji:'🎎', param:'650g', paramEn:'650g' },
    { id:35,  sku:'V42', name:'双头倒模', nameEn:'Double-hole Doll', price:20.000, category:'doll', catName:'倒模', catNameEn:'Dolls & Hips', emoji:'🎎', param:'520g', paramEn:'520g' },
    { id:36,  sku:'V43', name:'小号臀', nameEn:'Small Hip', price:30.000, category:'doll', catName:'倒模', catNameEn:'Dolls & Hips', emoji:'🍑', param:'1130g', paramEn:'1130g' },
    { id:37,  sku:'V44', name:'中号臀', nameEn:'Medium Hip', price:45.000, category:'doll', catName:'倒模', catNameEn:'Dolls & Hips', emoji:'🍑', param:'2300g', paramEn:'2300g' },
    { id:38,  sku:'V45', name:'大号臀', nameEn:'Large Hip', price:75.000, category:'doll', catName:'倒模', catNameEn:'Dolls & Hips', emoji:'🍑', param:'4800g', paramEn:'4800g' },
    { id:39,  sku:'V46', name:'小号半身', nameEn:'Small Torso', price:35.000, category:'doll', catName:'倒模', catNameEn:'Dolls & Hips', emoji:'🧍', param:'1770g', paramEn:'1770g' },
    { id:40,  sku:'V47', name:'中号半身', nameEn:'Medium Torso', price:55.000, category:'doll', catName:'倒模', catNameEn:'Dolls & Hips', emoji:'🧍', param:'3000g', paramEn:'3000g' },
    { id:41,  sku:'V48', name:'大号半身', nameEn:'Large Torso', price:75.000, category:'doll', catName:'倒模', catNameEn:'Dolls & Hips', emoji:'🧍', param:'4800g', paramEn:'4800g' },
    { id:42,  sku:'V49', name:'小蝶61CM', nameEn:'Butterfly Doll 61cm', price:90.000, category:'doll', catName:'倒模', catNameEn:'Dolls & Hips', emoji:'🦋', param:'7000g', paramEn:'7000g' },
    { id:43,  sku:'V66', name:'低配小蝶', nameEn:'Butterfly Doll Lite', price:55.000, category:'doll', catName:'倒模', catNameEn:'Dolls & Hips', emoji:'🦋', param:'2400g', paramEn:'2400g' },

    // ========== 束缚 / Bondage ==========
    { id:44,  sku:'V37', name:'锁鸟笼', nameEn:'Chastity Cage', price:30.000, category:'bondage', catName:'束缚', catNameEn:'Bondage', emoji:'🔒', param:'45mm', paramEn:'45mm' },

    // ========== SM ==========
    { id:45,  sku:'V52', name:'SM套装', nameEn:'SM Kit', price:25.000, category:'sm', catName:'SM套装', catNameEn:'SM Kit', emoji:'⛓️', param:'十二件套', paramEn:'12-Piece Set' },

    // ========== 炮机 / Machines ==========
    { id:46,  sku:'V50', name:'伸缩炮机（遥控充电款）', nameEn:'Telescopic Machine (Remote)', price:65.000, category:'machine', catName:'炮机', catNameEn:'Machines', emoji:'🔫', param:'遥控充电', paramEn:'Remote & Rechargeable' },
    { id:47,  sku:'V53', name:'炮机（赠三根阳具）', nameEn:'Machine (+3 Free Dildos)', price:80.000, category:'machine', catName:'炮机', catNameEn:'Machines', emoji:'🔫', param:'赠3阳具', paramEn:'+3 Free Dildos' }
];
