/**
 * 图片优化工具类
 * 提供图片压缩、格式转换、懒加载等功能
 */
export default {
	
	/**
	 * 检测浏览器是否支持WebP格式
	 * @returns {Promise<boolean>}
	 */
	checkWebPSupport() {
		return new Promise((resolve) => {
			const webP = new Image();
			webP.onload = webP.onerror = () => {
				resolve(webP.height === 2);
			};
			webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
		});
	},

	/**
	 * 获取优化后的图片URL
	 * @param {string} originalUrl - 原始图片URL
	 * @param {number} width - 目标宽度
	 * @param {number} quality - 图片质量 (1-100)
	 * @param {string} format - 目标格式 ('webp', 'jpg', 'png')
	 * @returns {string}
	 */
	getOptimizedImageUrl(originalUrl, options = {}) {
		if (!originalUrl) return '';
		
		const {
			width = 300,
			height = null,
			quality = 80,
			format = 'webp',
			mode = 'lfit' // lfit(等比缩放), mfit(等比缩放填满), fill(强制缩放)
		} = options;
		
		// 如果是本地图片或已经包含处理参数，直接返回
		if (originalUrl.startsWith('/static/') || 
			originalUrl.includes('x-oss-process') || 
			originalUrl.includes('imageView2')) {
			return originalUrl;
		}
		
		// 构建OSS图片处理参数（阿里云OSS）
		let params = [];
		
		// 尺寸调整
		if (height) {
			params.push(`resize,m_${mode},w_${width},h_${height}`);
		} else {
			params.push(`resize,m_${mode},w_${width}`);
		}
		
		// 质量调整
		params.push(`quality,q_${quality}`);
		
		// 格式转换
		if (format !== 'original') {
			params.push(`format,${format}`);
		}
		
		// 自动旋转（根据EXIF信息）
		params.push('auto-orient,1');
		
		const separator = originalUrl.includes('?') ? '&' : '?';
		return `${originalUrl}${separator}x-oss-process=image/${params.join('/')}`;
	},

	/**
	 * 获取腾讯云COS优化参数
	 * @param {string} originalUrl - 原始图片URL
	 * @param {object} options - 处理选项
	 * @returns {string}
	 */
	getTencentOptimizedUrl(originalUrl, options = {}) {
		if (!originalUrl) return '';
		
		const {
			width = 300,
			height = null,
			quality = 80,
			format = 'webp'
		} = options;
		
		if (originalUrl.startsWith('/static/') || originalUrl.includes('imageView2')) {
			return originalUrl;
		}
		
		// 腾讯云COS imageView2参数
		let params = [`w/${width}`];
		
		if (height) {
			params.push(`h/${height}`);
		}
		
		params.push(`q/${quality}`);
		
		if (format !== 'original') {
			params.push(`format/${format}`);
		}
		
		const separator = originalUrl.includes('?') ? '&' : '?';
		return `${originalUrl}${separator}imageView2/1/${params.join('/')}`;
	},

	/**
	 * 智能选择图片处理方式
	 * @param {string} originalUrl - 原始图片URL
	 * @param {object} options - 处理选项
	 * @returns {string}
	 */
	getSmartOptimizedUrl(originalUrl, options = {}) {
		if (!originalUrl) return '';
		
		// 根据URL判断云服务商
		if (originalUrl.includes('aliyuncs.com') || originalUrl.includes('oss-')) {
			return this.getOptimizedImageUrl(originalUrl, options);
		} else if (originalUrl.includes('qcloud.com') || originalUrl.includes('cos.')) {
			return this.getTencentOptimizedUrl(originalUrl, options);
		} else {
			// 默认使用阿里云格式
			return this.getOptimizedImageUrl(originalUrl, options);
		}
	},

	/**
	 * 预设的图片尺寸配置
	 */
	presets: {
		// 证书缩略图
		certificateThumb: {
			width: 300,
			quality: 75,
			format: 'webp'
		},
		// 证书预览图
		certificatePreview: {
			width: 1200,
			quality: 85,
			format: 'webp'
		},
		// 头像缩略图
		avatarThumb: {
			width: 200,
			height: 200,
			quality: 80,
			format: 'webp',
			mode: 'fill'
		},
		// 头像大图
		avatarLarge: {
			width: 400,
			height: 400,
			quality: 85,
			format: 'webp',
			mode: 'fill'
		},
		// 商品缩略图
		productThumb: {
			width: 300,
			height: 300,
			quality: 75,
			format: 'webp',
			mode: 'fill'
		},
		// 商品详情图
		productDetail: {
			width: 800,
			quality: 85,
			format: 'webp'
		},
		// 轮播图
		bannerImage: {
			width: 750,
			height: 300,
			quality: 80,
			format: 'webp',
			mode: 'fill'
		}
	},

	/**
	 * 使用预设配置获取优化图片
	 * @param {string} originalUrl - 原始图片URL
	 * @param {string} presetName - 预设名称
	 * @returns {string}
	 */
	getPresetUrl(originalUrl, presetName) {
		const preset = this.presets[presetName];
		if (!preset) {
			console.warn(`未找到预设配置: ${presetName}`);
			return originalUrl;
		}
		
		return this.getSmartOptimizedUrl(originalUrl, preset);
	},

	/**
	 * 图片懒加载工具类
	 */
	LazyLoader: class {
		constructor(options = {}) {
			this.options = {
				rootMargin: '50px',
				threshold: 0.1,
				loadingClass: 'img-loading',
				loadedClass: 'img-loaded',
				errorClass: 'img-error',
				...options
			};
			
			this.observer = null;
			this.images = new Map();
			this.init();
		}

		init() {
			if (typeof IntersectionObserver === 'undefined') {
				console.warn('IntersectionObserver不支持，将直接加载所有图片');
				return;
			}

			this.observer = new IntersectionObserver((entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						this.loadImage(entry.target);
						this.observer.unobserve(entry.target);
					}
				});
			}, {
				rootMargin: this.options.rootMargin,
				threshold: this.options.threshold
			});
		}

		/**
		 * 观察图片元素
		 * @param {HTMLElement} imgElement - 图片元素
		 * @param {string} src - 图片URL
		 * @param {Function} onLoad - 加载成功回调
		 * @param {Function} onError - 加载失败回调
		 */
		observe(imgElement, src, onLoad, onError) {
			if (!this.observer) {
				// 不支持IntersectionObserver，直接加载
				this.loadImageDirect(imgElement, src, onLoad, onError);
				return;
			}

			this.images.set(imgElement, { src, onLoad, onError });
			imgElement.classList.add(this.options.loadingClass);
			this.observer.observe(imgElement);
		}

		/**
		 * 加载图片
		 * @param {HTMLElement} imgElement - 图片元素
		 */
		loadImage(imgElement) {
			const imageData = this.images.get(imgElement);
			if (!imageData) return;

			this.loadImageDirect(imgElement, imageData.src, imageData.onLoad, imageData.onError);
		}

		/**
		 * 直接加载图片
		 * @param {HTMLElement} imgElement - 图片元素
		 * @param {string} src - 图片URL
		 * @param {Function} onLoad - 加载成功回调
		 * @param {Function} onError - 加载失败回调
		 */
		loadImageDirect(imgElement, src, onLoad, onError) {
			const img = new Image();
			
			img.onload = () => {
				imgElement.src = src;
				imgElement.classList.remove(this.options.loadingClass);
				imgElement.classList.add(this.options.loadedClass);
				onLoad && onLoad(imgElement);
			};
			
			img.onerror = () => {
				imgElement.classList.remove(this.options.loadingClass);
				imgElement.classList.add(this.options.errorClass);
				onError && onError(imgElement);
			};
			
			img.src = src;
		}

		/**
		 * 销毁观察者
		 */
		destroy() {
			if (this.observer) {
				this.observer.disconnect();
				this.observer = null;
			}
			this.images.clear();
		}
	},

	/**
	 * 图片压缩工具（客户端压缩）
	 * @param {File} file - 文件对象
	 * @param {object} options - 压缩选项
	 * @returns {Promise<Blob>}
	 */
	compressImage(file, options = {}) {
		return new Promise((resolve, reject) => {
			const {
				maxWidth = 1200,
				maxHeight = 1200,
				quality = 0.8,
				mimeType = 'image/jpeg'
			} = options;

			const canvas = document.createElement('canvas');
			const ctx = canvas.getContext('2d');
			const img = new Image();

			img.onload = () => {
				// 计算压缩后的尺寸
				let { width, height } = img;
				
				if (width > maxWidth || height > maxHeight) {
					const ratio = Math.min(maxWidth / width, maxHeight / height);
					width *= ratio;
					height *= ratio;
				}

				canvas.width = width;
				canvas.height = height;

				// 绘制压缩后的图片
				ctx.drawImage(img, 0, 0, width, height);

				// 转换为Blob
				canvas.toBlob(resolve, mimeType, quality);
			};

			img.onerror = reject;
			img.src = URL.createObjectURL(file);
		});
	},

	/**
	 * 将Base64转换为Blob
	 * @param {string} base64 - Base64字符串
	 * @param {string} mimeType - MIME类型
	 * @returns {Blob}
	 */
	base64ToBlob(base64, mimeType) {
		const byteString = atob(base64.split(',')[1]);
		const arrayBuffer = new ArrayBuffer(byteString.length);
		const intArray = new Uint8Array(arrayBuffer);
		
		for (let i = 0; i < byteString.length; i++) {
			intArray[i] = byteString.charCodeAt(i);
		}
		
		return new Blob([arrayBuffer], { type: mimeType });
	}
}; 