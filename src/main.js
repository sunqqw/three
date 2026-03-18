import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
// 导入lil-gui
import { GUI } from 'three/examples/jsm/libs/lil-gui.module.min.js'

// 1. Create a scene
const scene = new THREE.Scene()

// 2. Create a camera (视角，宽高比，近平面，远平面)
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)

// 3. Create a renderer
const renderer = new THREE.WebGLRenderer()
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

// 创建几何体
const geometry = new THREE.BoxGeometry(1, 1, 1)
// 材质
const material = new THREE.MeshBasicMaterial({color: 0x00ff00})
material.wireframe = true
// material.wireframeLinewidth = 2
// material.wireframeLinecap = "round"
// material.wireframeLinejoin = "round"
// material.wireframeLinewidth = 2
// material.wireframeLinecap = "round"
// material.wireframeLinejoin = "round"
// material.wireframeLinewidth = 2
// material.wireframeLinecap = "round"
// material.wireframeLinejoin = "round"
// 网格
let parentCube = new THREE.Mesh(geometry, material)
const cube = new THREE.Mesh(geometry, material)
parentCube.position.set(-3, 0, 0)

cube.scale.set(1, 2, 2)
// 
cube.rotation.set(Math.PI/4, Math.PI/4, Math.PI/4)
// 将网格添加到场景中
scene.add(cube)
scene.add(parentCube)

// 4. Add the camera to the scene
camera.position.z = 5
camera.position.x = 1
camera.position.y = 1
camera.lookAt(0,0,0)

// 添加世界坐标轴
const axesHelper = new THREE.AxesHelper(5)
scene.add(axesHelper)

// 添加轨道控制器
// 必须传入2个参数：
// 相机，让哪一个相机围绕目标运动。默认目标是原点。立方体在原点处。
// 渲染的画布dom对象，用于监听鼠标事件控制相机的围绕运动。 
const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true; // 启用阻尼
controls.dampingFactor = 0.25; // 阻尼因子
controls.enableZoom = true; // 启用缩放
controls.enablePan = true; // 启用平移


// 动画
function animate() {
  controls.update(); // 更新轨道控制器
  requestAnimationFrame(animate)
  renderer.render(scene, camera)
}
animate()

// 监听窗口变化
window.addEventListener("resize", () => {
  // 1. 更新渲染器
  renderer.setSize(window.innerWidth, window.innerHeight)
  // 2. 更新相机
  camera.aspect = window.innerWidth / window.innerHeight
  // 3. 更新相机投影矩阵
  camera.updateProjectionMatrix()
})

let eventObj = {
  fullScreen: () => {
    if (document.fullscreenElement) {
      document.exitFullscreen()
    } else {
      document.body.requestFullscreen()
    }
  }
}

let gui = new GUI()
gui.add(eventObj, 'fullScreen').name("全屏按钮")
let folder = gui.addFolder("立方体位置")
// 控制立方体位置
folder.add(cube.position, 'x', -3, 3).name("x轴位置")
folder.add(cube.position, 'y').name("y轴位置").min(-3).max(3).step(0.1)
folder.add(cube.position, 'z').name("z轴位置")
// 控制立方体缩放
folder.add(cube.scale, 'x').name("x轴缩放").onChange((value) => {
  // cube.scale.set(value, cube.scale.y, cube.scale.z)
  console.log(value)
})
folder.add(cube.scale, 'y').name("y轴缩放").onFinishChange((value) => {
  console.log(value)
})
folder.add(cube.scale, 'z').name("z轴缩放")
// 控制立方体旋转
folder.add(cube.rotation, 'x').name("x轴旋转")
folder.add(cube.rotation, 'y').name("y轴旋转")
folder.add(cube.rotation, 'z').name("z轴旋转")

gui.add(material, 'wireframe').name("线框模式")
gui.addColor(material, 'color').name("颜色")
