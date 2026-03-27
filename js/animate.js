  // 用简单的函数封装obj目标对象，target目标位置
        function animate(obj,target,callback){
        // var timer =setInterval(function(){  obj.timer更好，性能优化
            // 当我们点击太多次div会越来越快，因为开启太多定时器，解决方案，先清除以前的定时器，让我们只有一个定时器
            clearInterval(obj.timer);
            obj.timer =setInterval(function(){
                // 步长值写到定时器里面
                // 把我们的步长值取值为整数 Math.ceil向上取整Mathfloor向下取整
                // var step =Math.ceil((target-obj.offsetLeft)/10);
                // 过去回来
                var step =(target-obj.offsetLeft)/10;
                step =step>0?Math.ceil(step):Math.floor(step);
               
            if(obj.offsetLeft==target){
                // 停止动画实际是停止定时器
                clearInterval(obj.timer);
                // 调用函数
                if(callback){
                    callback();
                }

            }
            // 每次加一，步长值改为慢慢变小的值 步长公式=（目标值-现在的位置）/10
            obj.style.left=obj.offsetLeft+step+'px';
        },30)
               
    }