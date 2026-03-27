// ---------轮播图模块制作-js-----------
var banner = document.querySelector('.banner');
var arrowl = document.querySelector('.arrow-l');
var arrowr = document.querySelector('.arrow-r');
var bannerwidth = banner.offsetWidth;
// 鼠标经过上一页下一页隐藏出现
banner.addEventListener('mouseenter',function(){
	arrowl.style.display='block';
	arrowr.style.display='block';
	clearInterval(timer);
	timer=null;
})
banner.addEventListener('mouseleave',function(){
	arrowl.style.display='none';
	arrowr.style.display='none';
	timer = setInterval(function(){
		arrowr.click();
	},2000)
})
// 小圆点模块的生成
var imglist = document.querySelector('.imglist');
var circle = document.querySelector('.circle');
for(var i=0;i<imglist.children.length;i++){
	var li = document.createElement('li');
	// 记录他们的索引号
	li.setAttribute('index',i);
	circle.appendChild(li);
	// 给他第一个小圆点设置一个默认的current样式
	circle.children[0].className='current';
	// 排他思想
	li.addEventListener('click',function(){
		// 点击后将ol里面的其他样式改为空
		for(var j = 0;j<circle.children.length;j++){
			circle.children[j].className='';
		}
		// 点击后获取当前的索引号
		var index =this.getAttribute('index');
		console.log(index);
		num=index;
		// 将自己的样式改为current
		this.className='current';
		cir = index;
		// 嘿嘿嘿，到点击小圆点然后图片跟着一起切换
		animate(imglist,-index*bannerwidth);
		
	})
}
// 制作点击事件
// 克隆第一张图片
	var first = imglist.children[0].cloneNode(true);
	imglist.appendChild(first);
	var num =0;
	cir=num;
	// circle控制小圆圈的播放
	var cir=0;
	function syncBannerSizes() {
		bannerwidth = banner.offsetWidth;
		for (var k = 0; k < imglist.children.length; k++) {
			imglist.children[k].style.width = bannerwidth + 'px';
		}
		imglist.style.width = (imglist.children.length * bannerwidth) + 'px';
		imglist.style.left = -num * bannerwidth + 'px';
	}
	syncBannerSizes();
	
	arrowr.addEventListener('click',function(){
		if(num==imglist.children.length-1){
			imglist.style.left=0;
			num=0;
		}
		num++;
		animate(imglist,-num*bannerwidth);
		// 点击右侧控制小圆圈跟着一起变化，我们可以再声明一个变量控制小圆圈的变化
		cir++;
		// 如果circle=4说明我们走到最后克隆的这张图片了我们就复原
		if(cir==circle.children.length){
			cir=0;
		}
		circhange();
	})
	
	
	arrowl.addEventListener('click',function(){
		if(num==0){
			num=imglist.children.length-1;
			imglist.style.left=-num*bannerwidth;
		}
		num--;
		animate(imglist,-num*bannerwidth);
		// 点击右侧控制小圆圈跟着一起变化，我们可以再声明一个变量控制小圆圈的变化
		cir--;
		// 如果circle=4说明我们走到最后克隆的这张图片了我们就复原
		if(cir<0){
			cir=circle.children.length-1;
		}
		circhange();
	})
	//做全局变量优化来调用函数
	function circhange(){
		// 先清楚其他小圆圈的current类名
		for(var i= 0;i<circle.children.length;i++){
			circle.children[i].className='';
		}
		// 留下当下当前小圆圈的current类名
		circle.children[cir].className='current';
	}
	// 自动播放轮播图
	var timer = setInterval(function(){
		arrowr.click();
	},2000)
	window.addEventListener('resize', syncBannerSizes);