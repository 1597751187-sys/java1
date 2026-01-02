// 生成随机颜色
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// 基于热量值生成颜色 palette
function generateColorPalette(calories) {
    const palette = [];
    // 根据热量值选择主色调
    if (calories < 100) {
        // 低热量 - 绿色系
        palette.push('#228B22', '#32CD32', '#90EE90', '#98FB98');
    } else if (calories < 300) {
        // 中低热量 - 黄色系
        palette.push('#FFD700', '#FFFF00', '#FFFACD', '#FAFAD2');
    } else if (calories < 600) {
        // 中高热量 - 橙色系
        palette.push('#FF8C00', '#FFA500', '#FFDAB9', '#FFE4B5');
    } else {
        // 高热量 - 红色系
        palette.push('#FF0000', '#DC143C', '#FF6347', '#FFA07A');
    }
    return palette;
}

// 生成英文AI提示词
function generateAiPrompt(calories, foodName) {
    const colorPalette = generateColorPalette(calories);
    // 根据热量值选择不同的能量描述
    let energyIntensity;
    if (calories < 200) {
        energyIntensity = "gentle and subtle energy flows";
    } else if (calories < 500) {
        energyIntensity = "moderate energy patterns";
    } else {
        energyIntensity = "dynamic and vibrant energy bursts";
    }
    // 构建提示词
    return `Abstract visualization of ${calories} calories, ${colorPalette.slice(0, 2).join(' and ')} color palette, ${energyIntensity} representing the energy from ${foodName}, modern digital art with flowing organic shapes and textures`;
}

// 生成中文替代文本
function generateAltText(calories, foodName) {
    const colorPalette = generateColorPalette(calories);
    // 根据热量值选择不同的能量描述
    let energyIntensity;
    if (calories < 200) {
        energyIntensity = "柔和细腻的能量流动";
    } else if (calories < 500) {
        energyIntensity = "适中的能量模式";
    } else {
        energyIntensity = "动态活力的能量爆发";
    }
    // 构建替代文本
    return `抽象艺术作品，展示${calories}卡路里的能量，以${colorPalette.slice(0, 2).join('和')}为主色调，${energyIntensity}象征着${foodName}的能量，现代数字艺术风格，带有流动的有机形状和纹理`;
}

// 生成抽象艺术（方案A：使用预定义图片URL）
function generateAbstractArt(calories, foodName = "未知食物") {
    // 基于热量值和食物名称返回占位图片URL
    const foodSlug = foodName.toLowerCase().replace(/\s+/g, '-');
    return `https://via.placeholder.com/600x400?text=${encodeURIComponent(foodName)}+${calories}kcal`;
}

// 生成能量可视化描述
function generateEnergyVisualization(calories) {
    const visualizations = [
        `一只蜂鸟振翅 ${Math.floor(calories / 7)} 分钟所需的能量`,
        `一盏40瓦灯泡点亮 ${Math.floor(calories / 40)} 小时的能量`,
        `一个成年人步行 ${Math.floor(calories / 7)} 分钟消耗的能量`,
        `一个成年人骑自行车 ${Math.floor(calories / 12)} 分钟消耗的能量`,
        `一个成年人跑步 ${Math.floor(calories / 20)} 分钟消耗的能量`,
        `一台笔记本电脑工作 ${Math.floor(calories / 50)} 小时的能量`
    ];
    return visualizations[Math.floor(Math.random() * visualizations.length)];
}

// 生成诗意解读
function generatePoem(foodName, calories) {
    const poemTemplates = [
        `这${foodName}蕴含着${calories}卡路里的能量，如同${generateEnergyVisualization(calories)}，为生命注入活力。`,
        `${foodName}的${calories}卡路里，是大自然的馈赠，每一口都承载着生命的力量。`,
        `在这${foodName}的${calories}卡路里中，我们感受到生活的美好与能量的流动。`,
        `${foodName}带来的${calories}卡路里，不仅是身体的燃料，更是心灵的慰藉。`,
        `这${foodName}的${calories}卡路里，如同艺术品般精致，为我们的生活增添色彩。`
    ];
    return poemTemplates[Math.floor(Math.random() * poemTemplates.length)];
}

// 展品数据
let exhibits = [
    {
        id: 1,
        foodName: "一根香蕉",
        calories: 105,
        servingSize: "1根（约120克）",
        category: "水果",
        imageDescription: "明亮的黄色抽象画，流畅的曲线和渐变色调，象征香蕉的自然能量",
        poem: "这抹阳光般的黄色，蕴含着清晨的活力，足以让你漫步二十分钟，感受微风轻抚脸颊的温柔",
        colorPalette: ["#FDB813", "#F9E79F", "#D4AC0D", "#7D6608"],
        energyVisualization: "一只蜂鸟振翅15分钟所需的能量",
        imageUrl: "./assets/images/banana-105kcal.jpg",
        aiPrompt: "Abstract visualization of 105 calories, vibrant yellow color palette with subtle green accents, flowing organic curves representing the natural energy from a banana, bright and refreshing modern digital art",
        altText: "抽象艺术作品，展示105卡路里的能量，以明亮的黄色为主色调，带有柔和的绿色点缀，流畅的有机曲线象征着香蕉的自然能量，明亮清新的现代数字艺术风格"
    },
    {
        id: 2,
        foodName: "一杯拿铁咖啡",
        calories: 180,
        servingSize: "1杯（约240毫升）",
        category: "饮品",
        imageDescription: "温暖的棕色渐变背景，白色奶泡形成的抽象图案，如同咖啡杯中的漩涡",
        poem: "这杯温暖的唤醒剂，带着烘焙的香气，足以支撑你完成一个小时的轻度工作",
        colorPalette: ["#8B4513", "#D2B48C", "#F5DEB3", "#A0522D"],
        energyVisualization: "一盏40瓦灯泡点亮4.5小时的能量",
        imageUrl: "./assets/images/latte-180kcal.jpg",
        aiPrompt: "Abstract visualization of 180 calories, warm brown color palette with creamy white accents, swirling patterns like milk foam in a latte, cozy and energizing modern digital art",
        altText: "抽象艺术作品，展示180卡路里的能量，以温暖的棕色为主色调，带有奶油白色点缀，漩涡状图案如同拿铁咖啡中的奶泡，舒适而充满活力的现代数字艺术风格"
    },
    {
        id: 3,
        foodName: "一块巧克力蛋糕",
        calories: 300,
        servingSize: "1块（约100克）",
        category: "甜点",
        imageDescription: "深棕色和金色交织的抽象纹理，点缀着明亮的高光，如同巧克力酱的流动",
        poem: "这块甜蜜的杰作，融化在口中的瞬间，释放出足以让心脏跳动加速的能量，仿佛一场味觉的烟花表演",
        colorPalette: ["#382110", "#8B4513", "#DAA520", "#FFFACD"],
        energyVisualization: "一个成年人爬楼梯15分钟消耗的能量",
        imageUrl: "./assets/images/chocolate-cake-300kcal.jpg",
        aiPrompt: "Abstract visualization of 300 calories, rich chocolate brown and golden color palette, dynamic energy flows representing the burst of energy from a chocolate cake, luxurious and indulgent modern digital art",
        altText: "抽象艺术作品，展示300卡路里的能量，以浓郁的巧克力棕色和金色为主色调，动态的能量流动象征着巧克力蛋糕爆发的能量，奢华而放纵的现代数字艺术风格"
    },
    {
        id: 4,
        foodName: "一份炸鸡套餐",
        calories: 800,
        servingSize: "1份（约350克）",
        category: "快餐",
        imageDescription: "鲜艳的红色和黄色对比，强烈的线条和几何形状，表现出快餐的活力与冲击力",
        poem: "这顿丰盛的快餐，蕴含着巨大的能量，足以让你进行一场45分钟的跑步训练",
        colorPalette: ["#FF0000", "#FFD700", "#8B0000", "#F0E68C"],
        energyVisualization: "一辆电动车行驶5公里所需的能量",
        imageUrl: "./assets/images/fried-chicken-800kcal.jpg",
        aiPrompt: "Abstract visualization of 800 calories, bold red and golden yellow color palette, explosive geometric shapes representing the intense energy from a fried chicken meal, vibrant and impactful modern digital art",
        altText: "抽象艺术作品，展示800卡路里的能量，以大胆的红色和金黄色为主色调，爆炸式的几何形状象征着炸鸡套餐的强烈能量，充满活力和冲击力的现代数字艺术风格"
    },
    {
        id: 5,
        foodName: "一片烤三文鱼",
        calories: 208,
        servingSize: "1片（约150克）",
        category: "高蛋白",
        imageDescription: "蓝色和橙色的渐变，流动的线条和有机形状，象征海洋的活力与营养",
        poem: "这片来自海洋的馈赠，富含优质蛋白和健康脂肪，为你提供持续的能量，如同海浪般源源不断",
        colorPalette: ["#1E90FF", "#FF8C00", "#4682B4", "#FFA500"],
        energyVisualization: "一个成年人步行30分钟消耗的能量",
        imageUrl: "./assets/images/salmon-208kcal.jpg",
        aiPrompt: "Abstract visualization of 208 calories, ocean blue and orange color palette, flowing organic shapes representing the nourishing energy from grilled salmon, fresh and revitalizing modern digital art",
        altText: "抽象艺术作品，展示208卡路里的能量，以海洋蓝色和橙色为主色调，流动的有机形状象征着烤三文鱼的滋养能量，新鲜而充满活力的现代数字艺术风格"
    },
    {
        id: 6,
        foodName: "一个苹果",
        calories: 95,
        servingSize: "1个（约180克）",
        category: "水果",
        imageDescription: "绿色和红色的渐变，简洁的圆形和有机纹理，表现出苹果的新鲜与自然",
        poem: "这个脆甜的苹果，如同大自然的能量胶囊，为你提供清新的活力，让思维更加敏捷",
        colorPalette: ["#008000", "#FF0000", "#90EE90", "#FFA07A"],
        energyVisualization: "一只松鼠活动30分钟所需的能量",
        imageUrl: "./assets/images/apple-95kcal.jpg",
        aiPrompt: "Abstract visualization of 95 calories, crisp green and red color palette, simple circular shapes with organic textures representing the fresh energy from an apple, clean and vibrant modern digital art",
        altText: "抽象艺术作品，展示95卡路里的能量，以清新的绿色和红色为主色调，简单的圆形带有有机纹理，象征着苹果的新鲜能量，干净而充满活力的现代数字艺术风格"
    },
    {
        id: 7,
        foodName: "一杯可乐",
        calories: 140,
        servingSize: "1杯（约355毫升）",
        category: "饮料",
        imageDescription: "深红色的液体渐变，气泡般的几何形状，表现出可乐的活力与刺激",
        poem: "这杯冒泡的饮料，充满了糖分的能量，瞬间唤醒你的味觉，但也提醒着适度的重要性",
        colorPalette: ["#8B0000", "#DC143C", "#FF6347", "#FFA07A"],
        energyVisualization: "一个成年人跳绳10分钟消耗的能量",
        imageUrl: "./assets/images/cola-140kcal.jpg",
        aiPrompt: "Abstract visualization of 140 calories, deep red color palette with carbonation bubbles, dynamic patterns representing the stimulating energy from a cola, bold and invigorating modern digital art",
        altText: "抽象艺术作品，展示140卡路里的能量，以深红色为主色调，带有碳酸气泡，动态图案象征着可乐的刺激能量，大胆而令人振奋的现代数字艺术风格"
    },
    {
        id: 8,
        foodName: "一份凯撒沙拉",
        calories: 250,
        servingSize: "1份（约200克）",
        category: "沙拉",
        imageDescription: "绿色的主色调，点缀着白色和黄色，表现出沙拉的新鲜与健康",
        poem: "这份色彩丰富的沙拉，如同花园的缩影，为你提供均衡的营养，让身体焕发活力",
        colorPalette: ["#228B22", "#F0E68C", "#FFFFFF", "#DAA520"],
        energyVisualization: "一个成年人骑自行车20分钟消耗的能量",
        imageUrl: "./assets/images/caesar-salad-250kcal.jpg",
        aiPrompt: "Abstract visualization of 250 calories, fresh green color palette with creamy white and golden accents, leafy organic shapes representing the balanced energy from a Caesar salad, healthy and vibrant modern digital art",
        altText: "抽象艺术作品，展示250卡路里的能量，以新鲜的绿色为主色调，带有奶油白色和金色点缀，叶子状的有机形状象征着凯撒沙拉的平衡能量，健康而充满活力的现代数字艺术风格"
    }
];

// DOM元素
const galleryGrid = document.getElementById('galleryGrid');
const modal = document.getElementById('exhibitModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');
const foodInput = document.getElementById('foodInput');
const calorieInput = document.getElementById('calorieInput');
const createArtBtn = document.getElementById('createArt');

// 初始化画廊
function initGallery() {
    exhibits.forEach(exhibit => {
        const exhibitCard = createExhibitCard(exhibit);
        galleryGrid.appendChild(exhibitCard);
    });
}

// 创建展品卡片
function createExhibitCard(exhibit) {
    const card = document.createElement('div');
    card.className = 'exhibit-card';
    card.dataset.id = exhibit.id;
    
    card.innerHTML = `
        <img src="${exhibit.imageUrl}" alt="${exhibit.altText || exhibit.foodName}" class="exhibit-image">
        <div class="exhibit-info">
            <h3 class="exhibit-name">${exhibit.foodName}</h3>
            <p class="exhibit-calories">${exhibit.calories} 卡路里</p>
        </div>
    `;
    
    // 添加点击事件
    card.addEventListener('click', () => openModal(exhibit));
    
    return card;
}

// 创建新展品
function createNewExhibit(foodName, calories) {
    const newExhibit = {
        id: Date.now(),
        foodName: foodName,
        calories: calories,
        servingSize: "自定义份量",
        category: "自定义",
        imageDescription: `基于${calories}卡路里生成的抽象艺术`,
        poem: generatePoem(foodName, calories),
        colorPalette: generateColorPalette(calories),
        energyVisualization: generateEnergyVisualization(calories),
        imageUrl: generateAbstractArt(calories, foodName),
        aiPrompt: generateAiPrompt(calories, foodName),
        altText: generateAltText(calories, foodName)
    };
    
    // 添加到展品列表
    exhibits.push(newExhibit);
    
    // 创建并添加展品卡片
    const exhibitCard = createExhibitCard(newExhibit);
    galleryGrid.appendChild(exhibitCard);
    
    // 清空输入框
    foodInput.value = '';
    calorieInput.value = '';
    
    // 滚动到新创建的展品
    exhibitCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// 打开弹窗
function openModal(exhibit) {
    modalBody.innerHTML = `
        <img src="${exhibit.imageUrl}" alt="${exhibit.altText || exhibit.foodName}" class="modal-image">
        <div class="modal-info">
            <h3>${exhibit.foodName}</h3>
            <p class="modal-calories">${exhibit.calories} 卡路里</p>
            <p class="modal-serving">份量：${exhibit.servingSize}</p>
            <p class="modal-poem">"${exhibit.poem}"</p>
            <p class="modal-energy">能量可视化：${exhibit.energyVisualization}</p>
            <div class="modal-color-palette">
                ${exhibit.colorPalette.map(color => `<div class="color-swatch" style="background-color: ${color}"></div>`).join('')}
            </div>
            ${exhibit.aiPrompt ? `<p class="modal-ai-prompt"><strong>AI提示词：</strong>${exhibit.aiPrompt}</p>` : ''}
        </div>
    `;
    
    modal.style.display = 'block';
}

// 关闭弹窗
function closeModalFunc() {
    modal.style.display = 'none';
}

// 点击弹窗外部关闭
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModalFunc();
    }
});

// 键盘事件：ESC键关闭弹窗
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModalFunc();
    }
});

// 创建艺术按钮点击事件
createArtBtn.addEventListener('click', () => {
    const foodName = foodInput.value.trim();
    const calories = parseInt(calorieInput.value);
    
    if (foodName && !isNaN(calories) && calories > 0) {
        createNewExhibit(foodName, calories);
    } else {
        alert('请输入有效的食物名称和热量值');
    }
});

// 回车键事件
foodInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        calorieInput.focus();
    }
});

calorieInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        createArtBtn.click();
    }
});

// 事件监听器
closeModal.addEventListener('click', closeModalFunc);

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', initGallery);