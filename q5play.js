/**
 *            /5555555            /ll
 *           | 55____/           | ll
 *   /qqqqqq | 55        /pppppp | ll  /aaaaaa  /yy   /yy
 *  /qq__  qq| 5555555  /pp__  pp| ll |____  aa| yy  | yy
 * | qq  \ qq|_____  55| pp  \ pp| ll  /aaaaaaa| yy  | yy
 * | qq  | qq /55  \ 55| pp  | pp| ll /aa__  aa| yy  | yy
 * |  qqqqqqq|  555555/| ppppppp/| ll|  aaaaaaa|  yyyyyyy
 *  \____  qq \______/ | pp____/ |__/ \_______/ \____  yy
 *       | qq          | pp                     /yy  | yy
 *       | qq          | pp                    |  yyyyyy/
 *       |__/          |__/                     \______/
 *
 * @package q5play
 * @version 4.7
 * @author quinton-ashley
 * @website https://q5play.org
 */

let q5play_version = '4.7';

if (typeof globalThis.Q5 == 'undefined' && typeof globalThis.p5 == 'undefined') {
	throw new Error('q5play requires q5 to be loaded first. Visit https://q5js.org to learn more.');
}

let box2dPromise,
	using_p5 = false;

// called when a new instance of Q5 is created
async function q5playPreSetup(q) {
	const $ = this;

	using_p5 = !$._q5;

	if (!box2dPromise) {
		box2dPromise = (async () => {
			let box2d3 = 'https://q5play.org/Box2D.deluxe.mjs';

			try {
				box2d3 = import.meta.resolve('box2d3-wasm');
			} catch (e) {}

			let Box2DFactory = await import(box2d3);
			return await Box2DFactory.default({
				pthreadCount: 0
			});
		})();
	}
	const Box2D = await box2dPromise;

	const {
		b2Vec2,
		b2Rot,
		b2MakeRot,
		b2AABB,
		b2Transform,
		b2QueryFilter,
		TaskSystem,
		b2ComputeHull,
		DebugDrawCommandBuffer,

		b2Pos_zero,
		b2Rot_identity,
		b2InvMulRot,

		/* World */
		b2DefaultWorldDef,
		b2CreateWorld,
		b2DestroyWorld,
		b2World_Step,
		b2World_Draw,
		b2World_GetContactEvents,
		b2World_GetSensorEvents,
		b2World_GetJointEvents,
		b2World_EnableSleeping,
		b2World_IsSleepingEnabled,
		b2World_GetAwakeBodyCount,
		b2World_GetRestitutionThreshold,
		b2World_SetRestitutionThreshold,
		b2World_GetHitEventThreshold,
		b2World_SetHitEventThreshold,
		b2World_GetProfile,
		b2World_GetCounters,
		b2World_OverlapAABB,
		b2World_OverlapShape,
		b2World_CastRay,
		b2World_CastRayClosest,
		b2World_CastShape,
		b2World_SetCustomFilterCallback,
		b2World_SetPreSolveCallback,
		b2World_DeleteCallback,
		b2World_GetGravity,
		b2World_SetGravity,
		b2World_Explode,
		b2World_SetContactRecycleDistance,
		b2Scratch_GetPointer,
		b2Heap_GetPageCount,
		b2Heap_RefreshViews,

		/* Explosion */
		b2DefaultExplosionDef,

		/* Shape */
		b2DefaultShapeDef,
		b2MakeBox,
		b2MakeRoundedBox,
		b2MakeOffsetBox,
		b2MakeOffsetRoundedBox,
		b2MakePolygon,
		b2MakeOffsetRoundedPolygon,
		b2MakeProxy,
		b2Circle,
		b2Polygon,
		b2Capsule,
		b2Segment,

		b2CreatePolygonShape,
		b2CreateCircleShape,
		b2CreateCapsuleShape,
		b2CreateSegmentShape,
		b2DestroyShape,

		b2Shape_IsValid,
		b2Shape_TestPoint,
		b2Shape_GetBody,
		b2Shape_CastRay,
		b2Shape_SetDensity,
		b2Shape_SetFriction,
		b2Shape_SetRestitution,
		b2Shape_GetSurfaceMaterial,
		b2Shape_SetSurfaceMaterial,
		b2Shape_EnablePreSolveEvents,
		b2Shape_EnableContactEvents,
		b2Shape_EnableSensorEvents,
		b2Shape_EnableHitEvents,
		b2Shape_ApplyWindFrom,
		b2Shape_ApplyBuoyancyFrom,
		b2Shape_GetCircle,
		b2Shape_SetCircle,
		b2Shape_GetCapsule,
		b2Shape_SetCapsule,
		b2Shape_GetPolygon,
		b2Shape_SetPolygon,
		b2Shape_GetSegment,
		b2Shape_SetSegment,
		b2Shape_GetChainSegment,
		b2Shape_GetParentChain,
		b2Shape_GetBounds,
		b2Shape_GetContactCapacity,
		b2Shape_GetContactData,
		b2Shape_GetClosestPoint,

		/* Chain */
		b2DefaultChainDef,
		b2CreateChain,
		b2Chain_GetSegmentCount,
		b2Chain_GetSegments,
		b2DestroyChain,

		/* Body */
		b2BodyType,
		b2DefaultBodyDef,
		b2CreateBody,
		b2DestroyBody,
		b2Body_GetPointer,
		b2Body_GetPosition,
		b2Body_GetPositionInto,
		b2Body_GetRotation,
		b2Body_GetRotationInto,
		b2Body_GetTransform,
		b2Body_SetTransform,
		b2Body_SetTransformXY,
		b2Body_SetTargetTransform,
		b2Body_GetLocalPoint,
		b2Body_GetWorldPoint,
		b2Body_GetLocalVector,
		b2Body_GetWorldVector,
		b2Body_GetMass,
		b2Body_SetMassData,
		b2Body_GetMassData,
		b2Body_GetLocalCenter,
		b2Body_UpdateMassFromShapes,
		b2Body_GetLinearVelocityInto,
		b2Body_GetAngularVelocity,
		b2Body_SetAngularVelocity,
		b2Body_ApplyForceFrom,
		b2Body_ApplyForceToCenterFrom,
		b2Body_ApplyTorque,
		b2Body_GetLinearDamping,
		b2Body_SetLinearDamping,
		b2Body_GetAngularDamping,
		b2Body_SetAngularDamping,
		b2Body_GetGravityScale,
		b2Body_SetGravityScale,
		b2Body_SetType,
		b2Body_IsAwake,
		b2Body_SetAwake,
		b2Body_Enable,
		b2Body_Disable,
		b2Body_IsSleepingEnabled,
		b2Body_EnableSleeping,
		b2Body_GetSleepThreshold,
		b2Body_SetSleepThreshold,
		b2Body_IsBullet,
		b2Body_SetBullet,
		b2Body_ComputeBounds,
		b2Body_GetWorld,
		b2Body_IsFixedRotation,
		b2Body_SetFixedRotation,
		b2Body_SetLinearVelocityFrom,

		/* Joint */
		b2DefaultWeldJointDef, // glue joint
		b2CreateWeldJoint,
		b2DefaultDistanceJointDef,
		b2CreateDistanceJoint,
		b2DefaultMotorJointDef,
		b2CreateMotorJoint,
		b2DefaultPrismaticJointDef,
		b2CreatePrismaticJoint,
		b2DefaultRevoluteJointDef,
		b2CreateRevoluteJoint,
		b2DefaultWheelJointDef,
		b2CreateWheelJoint,

		b2Joint_IsValid,
		b2Joint_WakeBodies,
		b2Joint_GetLocalFrameA,
		b2Joint_GetLocalFrameB,
		b2Joint_SetLocalFrameA,
		b2Joint_SetLocalFrameB,
		b2Joint_GetCollideConnected,
		b2Joint_SetCollideConnected,
		b2Joint_GetConstraintForce,
		b2Joint_GetConstraintTorque,
		b2Joint_GetForceThreshold,
		b2Joint_SetForceThreshold,
		b2Joint_GetTorqueThreshold,
		b2Joint_SetTorqueThreshold,
		b2DestroyJoint
	} = Box2D;

	$.Box2D = Box2D;

	const scratchPtr = b2Scratch_GetPointer();
	const scratchIndex = scratchPtr >> 3;
	let scratchHeapPageCount = -1;
	let scratchF64;
	const getScratchF64 = () => {
		const pageCount = b2Heap_GetPageCount();
		if (pageCount !== scratchHeapPageCount) {
			b2Heap_RefreshViews();
			scratchHeapPageCount = pageCount;
			scratchF64 = new Float64Array(Box2D.HEAPU8.buffer);
		}
		return scratchF64;
	};

	let friendlyRounding = true;

	const Q5Play = class {
		constructor() {
			this.version = q5play_version;
			this.sprites = {};
			this.groups = {};
			this.groupsCreated = 0;
			this.spritesCreated = 0;
			this.spritesDrawn = 0;
			// settles when the latest in-progress Sprite.makeMesh call is done, else null
			this._meshTail = null;
			this.images = {};
			this.palettes = [];
			this.emojiScale = 1;
			this.os = {};
			this.context = 'web';
			this.silent = false;
			this.quiet = false;

			this.update = () => q5playUpdate.call($, q);
			this.draw = () => q5playPostDraw.call($, q);

			if (window.matchMedia) {
				this.hasMouse = window.matchMedia('(any-hover: none)').matches ? false : true;
			} else this.hasMouse = true;
			this.standardizeKeyboard = false;

			if (typeof navigator == 'object') {
				let idx = navigator.userAgent.indexOf('iPhone OS');
				if (idx > -1) {
					let version = navigator.userAgent.substring(idx + 10, idx + 12);

					this.os.platform = 'iOS';
					this.os.version = version;
				} else {
					let pl = navigator.userAgentData?.platform;
					if (!pl && navigator.platform) {
						pl = navigator.platform.slice(3);
						if (pl == 'Mac') pl = 'macOS';
						else if (pl == 'Win') pl = 'Windows';
						else if (pl == 'Lin') pl = 'Linux';
					}
					this.os.platform = pl;
				}
			}

			this.renderStats = false;
			this._renderStats = {
				x: 10,
				y: 10,
				font: 'monospace',
				fontSize: 14,
				gap: 22,
				chartWidth: 100,
				chartHeight: 40
			};
			this._fps = 60;
			this._fpsArr = [60];

			this.renderJointForces = false;

			/*
			 * Ledgers for contact relationship callback functions.
			 *
			 * Doing this:
			 * group1.collides(group2, cb1);
			 * let sprite0 = new group1.Sprite(...);
			 * sprite0.collides(sprite1, cb0);
			 *
			 * Would result in this:
			 * q5play._collides = {
			 *   1: {
			 *     2: cb1
			 *   },
			 *   1000: {
			 *     2: cb1,
			 *     1001: cb0
			 *   }
			 * };
			 */
			this._collides = {};
			this._colliding = {};
			this._collided = {};
			this._overlaps = {};
			this._overlapping = {};
			this._overlapped = {};
			this._passes = {};
		}

		get friendlyRounding() {
			return friendlyRounding;
		}
		set friendlyRounding(val) {
			friendlyRounding = val;
		}

		async splashScreen() {
			if (document.getElementById('made-with-q5play')) return;
			if (!using_p5) $._incrementPreload();
			let d = document.createElement('div');
			d.id = 'made-with-q5play';
			d.style =
				'position: absolute; width: 100%; height: 100%; top: 0; left: 0; z-index: 1000; background-color: black;';
			let logo = document.createElement('img');
			logo.style = `position: absolute; top: 50%; left: 50%; width: 80vmin; height: 40vmin; margin-left: -40vmin; margin-top: -20vmin; z-index: 1001; opacity: 1; scale: 1; transition: scale 1.5s, opacity 0.4s ease-in-out;`;
			logo.onerror = () => {
				logo.style.imageRendering = 'pixelated';
				logo.src = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAACACAYAAADktbcKAAABc2lDQ1BQaG90b3Nob3AgSUNDIHByb2ZpbGUAACiRfZC9S8NQFMWPVSloHUSHDg6ZxCFqaQW7OLQViiIYqoLVKU2/hCQ+kohU3MRVCv4HVnAWHCwiFVwcHATRQUQ3p04KXbQ870uUdNH7uLwfh3MP710gEFYZ03sAGKZjZdJJaTW7JgXf0EXHLVWzWUJRFgT/3h1Frtaj570fF1nNdu0gvp++Ns4uF3eewpP4v/ryBVuj+4s6ojHLoUiZWNl2mOBd4mGLHkVcFVzy+FhwzuNz17OcSRHfEktaWc0TN4nlXIde6mBD39L8PyBUMFeWRA71CGaxARsMOlRUIEFB7A//lOtPYZPcFVg0V0IZDs0kSBEJBeI5mNAwAZk4igh1VOzZi2s9/OxP9rW9V2CmwTm/8LX5BnA6TSur+9pYHBjsB27qTLVUV+qmDhSLwPsJMJAFhu5oZt0uxqLe60NJoPeF849RIHgItKucfx5x3q7R8DNwZX4DGP5qvdREziwAAAn3SURBVHic7Z29cqQ6EIXF1s1uuvm+jvN9zsnndZw7dcwNbHwxBqm71X9C56ty1dbODGqEzlFLCFEKAAAAAOZjiQ4AAAnruq7RMWwsyzKsjoYNHMxJJuEfGdEIhgsYzEtm8W+MZgJDBQvmZQTxb4xkAsMECuZlJPFvjGICQwQJ5mVE8W+MYAL/RAcAwBUs8f/71zCSHe8Pn3KcSO9QYF6aBuAl+isIZpA9C/gVHQAAZ6QXf5YYOoEBgPHIJLxGLNnnMGAAAEwMDACkI3uveSdgAGAsMqX/GwMPA2AAAEwMDACkInNveUdgAGAcMqb/G4MOA2AAAEwMDACkIWsveWdgAGAMMqf/GwMOA/AwELgNz1fbB3Ve/gxgQkyQAYAU9PaO1uL3KsMbGADITyO19hRms6zBhgEwABBONlFYk+l8SXMAmQIGIJrn66N7PkBLU737DVQzgPWTngIA6CJR+k/G8Y5Fr0ZPMwCIHoCx2DTLzQh+ZAAQPwBtUmYeha/fbwYA8YNUjJj+bwQuXOLo+GsIAPGDu/Lym/f955tNHBn5VQrED8AeqmFkzkComr7NUuD93Med/SzdeQalulTxcXt/VSzrhrAl+bqua2tS8DYGMBrH65JCzBxGeDjnzmz13/mikl9I/wH4yTDDgM6lx8gAEpIuzT8S3PsPkf4PAgwgiJTCBtOBh4EAj4nG/jMMA8gZwDEtrU1icSa4zr7bSoGlE2g9E2/UmKjxUv6vddyrY98ZpP+6iIYAVw211oiPDfPq7kTtroXkN5TfcUVzdj6UzyRlteLglh9FeC9pjNb5ee86pDoEkIjXmrMekmpGx99Ry+AeWxuzMoXp/8ji984kxHUlHAaIDeBMSJTPSjlvoBa/Ofv+2b8lSETfKvPsfCj1nLHH34gQ/+jpv2ediQygJiSJyLx+syzLtz8ulPE99TNtMpsAyAvuAnSgNRE6BIL0f+TUPxpR3QmGAVMZwD5lPv5xjsH5f+CLRfo/+pCiRgoD2PeW1LRZ8puzY0iHAxxgDiArIQZwNZauCVHym+PveucAarFQPhuWQdJ/y546IgvwGAaEZQCSVFqafvd+3mI6Q5iUOw4FyAuBpI1cW9BWJsClV/Se9XlnvEW5lXeXXYMWPA4Mqhim/3fsUTlQTUS0OrCyT8B+k5AUk4AAAD/2nT4MAICJgQGAa5D+m2L6uDHx2sEAAJiQbRgAAwBgYmAA4JxBFv+MTvQwAAYA3MH4Pwfruq4wAAAmBgYAfjLRxp8ZiBwGwACACrj9NyYwAAAmBi8G4XCVTnW+n20mtvXvyAQ+4D5U9Hx9qO4cjAwAhHCXp+l6yFAHeTIAycRTkp4XvZqM59u8dSYVv/Z7A5ABgJ84GuvzLUdP6IX7+Tau5dAGMFvjcYVpAr090wzXsfcc2XVMuIZDGwAwJsAE7moEGcW/LMvSPwdQG7vvgzh+zyrNrJVDjdUCStln36l9dvwOp1zq+b4/WPMzW0PteS7gTnMD7sIvhdWW5QZAaRSdK8pUHi6hxrB9T9sIqPVkYUBaK/qYJlDKR8Od3QQyi3/bFkxmAAoNK+3MuaYYOfV08d2veqqIkFuXz9dHKdz6p2QiB3qzgbRtpIHGMMYi5T+DbwAB68TdG4CGCTjWU29vywLZQJXMvf7GflNQngE4i/+yMjxuU/WYgFU9ccRnea2E2QD2C6jj0esvhzfiqC4E2l9g1slwG2uHODkxWvQ8RxFoLezYBNaK99v5956b4wThSFmABGvxH4W/Qb8N2LjQx4tq7vYKO9a0Ynz585ef0lXiOiuPXU9JVj9+IYhHezVbFiTp/8ufv2HiL0VpHcCPXu33p1tH3lo7EBbjRflWMTzfyvVkoWbvv+f94b5mICPcOhUJX1H8pRg8CyBqWJ8ndeWg1YoSDAe4MWqnn1apd/g4WzAkmHUfgYjx/hmqKwGtLtLz9VFtKJzU624NiYpZ738k2xDlDgh6fYr4S8n0NGDpa5ijTBKpxVjJAsIR3CW4Cy+/aR0S6bl+o15/j0oGcHkinFtWxz9lumO0Kt8xhlKcTbLRgGdN/y3g9Pp76AbQuJg/Gnhvo/YwAeadDRKVejo1AQfxh80LTJgBRCAR/obuEED7gu8n+LSOHd0oNcsXrMoD9qgOA4zhDQGsJnhaT7Mx761r4DZpZkzW80D6T4Bg7j29fynYD8AGz5nwrLPuyEyGgG8AEVnABVa9m8pxEwgza+8/A6Yv+1BElgEIViRRj0upkNa6ACnqxyWez1b2LCD9Z2CcSfVNAr4//n9mezeZIX4oqHxOoHz+/uqYZ79pcRUT67iNFYtXx6jVx/4zzVc/hfb+SP/dWNd1Db0LsM14avZg1GNKG7bVcVvHo55T1WAgrtsReTdA5TbgXjD7xtsjJItj1o7LObY0hr0R1I7Xe46Zx/4Z0n/pdedCvR3YxGrLuJLlYaCAY1oeN2u5LiTOUK7EOOrWYxs9wwDcBrwZmXv/SEgLc266JXkNGMBNsLozoklUfBxhR72bIKpu7J8GFMycD1VeMFcNJ6T3V0z/NdLynjbQ+3SpevtrzANIhwGpHgcGBAgGd6fUXypEDQFGlu3FUsqHe0QHAnh4zWSzIGQAPakuab2HkfjIK/s6yu/dH0CSAcAAgA7E9L93rFsTonXPa1k2eR1AxQTE+wH0PlEEABWrtwh7pN1WZWstApJ05F/CRxYAumBOAGrMeqsttAksW3tzUG5n/u3LMAEgomP2P/utSyu6en3FYcC3dQAYCgBvotbAi17IoVh2Fk4Fj0wAsNB4W7RTJnAlvujyWShmANUvwwgACc0FQIZCbL4LMrBsFl4GcASGAC5JbgIcAWqX7yX+UowNAMxNtQMweApQ5U6BUHxaJqA+3ocBgCiaGWAyE+hecxBY9ilWKwEBoDKCCWiLL7r8UgppQxAYADCHPA8UZARWt9jCyibuBIQNQYAL5IZmsIVVS2CW99dDynbYWh4ZABARmQmU0rfzdCml65Vz3WVTYIi/ZwEfDACIYd0WzrRX4FFcmWNr0Lt6FwYAuhjKBFriyh7fAY2l+zAA0A17gViE0KjiijKBAPGXAgMASqQ2Aclkmld8QcL/Op7mwQBINSTonUVPFp/F07owAKBOimxA6xZaktisHtWHAQATwkzA6t55UHzWe3TAAIAprkMC64UzzvF5bNADAwDmuGQDDqvmSilusXntzgUDAC6YmYCSuLLE570tHwwAuKIqNGVxqZtAcvGXAgMAAYh2ltqLzTil7jIC4VAkakNeGAAIw2uLOYm4MsemWn5k4QBYCq1XXNYmEC3+UmAAIAEWQtMUl3Z8GYS/kSYQALSEZiGwzLH1kCoYAHqE5iEuaXzZhL+RMigAOEKLEFf2+KikDQyAUupCyyCsq/gyxAYAAFX+AyqVmTiXMeeKAAAAAElFTkSuQmCC`;
			};
			let src = window._q5play_intro_image;
			if (src == '' || src?.includes('made_with_q5play')) {
				if (src.includes('bit.') || src.includes('pixel')) {
					logo.style.imageRendering = 'pixelated';
				}
				logo.src = src;
			} else {
				logo.src = 'https://q5play.org/assets/made_with_q5play.webp';
			}
			await new Promise((r) => (logo.onload = r));
			d.append(logo);
			document.body.append(d);
			await $.delay();
			logo.offsetHeight; // trigger css reflow
			logo.style.scale = 1.2;
			await $.delay(1100);
			logo.style.opacity = 0;
			await $.delay(400);
			d.style.display = 'none';
			d.remove();
			document.getElementById('made-with-q5play')?.remove();
			if (!using_p5) $._decrementPreload();
		}
	};

	$.q5play = new Q5Play();

	const log = (...args) => {
		if (!$.q5play.quiet && !$.q5play.silent) console.log(...args);
	};
	const warn = (...args) => {
		if (!$.q5play.silent) console.warn(...args);
	};
	const error = (...args) => {
		if (!$.q5play.silent) console.error(...args);
	};

	const DEGREES = $.DEGREES,
		DEGTORAD = Math.PI / 180,
		RADTODEG = 180 / Math.PI;

	// in q5play defaults
	$.angleMode(DEGREES);
	if (!using_p5) {
		// set later in p5 compatibility mode
		$.colorMode($.RGB, 1);
		$.imageMode($.CENTER);
	}

	const ZERO_VEC = new b2Vec2(0, 0),
		ZERO_ROT = b2MakeRot(0),
		NULL_FILTER = new b2QueryFilter(),
		SCALE_VEC = new b2Vec2(0, 0),
		TEMP_VEC = new b2Vec2(0, 0),
		CAST_TRANSLATION = new b2Vec2(0, 0),
		TEMP_ROT = new b2Rot();
	NULL_FILTER.categoryBits = 0xffffffff;
	NULL_FILTER.maskBits = 0xffffffff;

	let meterSize = 60;

	// scale to box2d coordinates from q5 coordinates
	const scaleTo = (x, y) => SCALE_VEC.Set(x / meterSize, y / meterSize);

	// scale from box2d coordinates to q5 coordinates
	const scaleFrom = (x, y) => ({ x: x * meterSize, y: y * meterSize });

	const linearSlop = 0.005,
		angularSlop = 0.0333;

	let visualSlop = 0.5;

	const isSlop = (val) => Math.abs(val) <= linearSlop;
	const setChainPoints = (chainDef, points, isLoop) => {
		let chainPoints = points;
		if (isLoop && points.length > 2 && points[0].x === points.at(-1).x && points[0].y === points.at(-1).y) {
			chainPoints = points.slice(0, -1);
		}

		chainDef.SetPoints(chainPoints);
		chainDef.isLoop = isLoop;
		if (isLoop) return;

		const setGhostPoint = (ghost, endpoint, neighbor) => {
			const dx = endpoint.x - neighbor.x;
			const dy = endpoint.y - neighbor.y;
			const length = Math.hypot(dx, dy);
			if (!length) {
				throw new Error('Open Box2D chains cannot have duplicate endpoint vertices.');
			}
			const distance = Math.max(length, linearSlop * 2);
			ghost.x = endpoint.x + (dx / length) * distance;
			ghost.y = endpoint.y + (dy / length) * distance;
		};

		setGhostPoint(chainDef.ghost1, chainPoints[0], chainPoints[1]);
		setGhostPoint(chainDef.ghost2, chainPoints.at(-1), chainPoints.at(-2));
	};
	const fixRound = (val) => {
		const v = Math.round(val);
		return Math.abs(val - v) <= linearSlop ? v : val;
	};
	const fixRoundAngular = (val) => {
		const v = Math.round(val);
		return Math.abs(val - v) <= angularSlop ? v : val;
	};

	const minAngleDist = (ang, rot) => {
		let full = $._angleMode == DEGREES ? 360 : $.TWO_PI;
		let dist1 = (ang - rot) % full;
		let dist2 = (full - Math.abs(dist1)) * -Math.sign(dist1);
		return (Math.abs(dist1) < Math.abs(dist2) ? dist1 : dist2) || 0;
	};

	let wID,
		usePhysics = true,
		cameraOn = false,
		timeScale = 1,
		castID = 0,
		shapeDict = {},
		jointDict = {},
		tileDict = {};

	const eventTypes = {
		_collisions: ['_collides', '_colliding', '_collided'],
		_overlappers: ['_overlaps', '_overlapping', '_overlapped']
	};

	$.DYN = $.DYNAMIC = 'dynamic';
	$.STA = $.STATIC = 'static';
	$.KIN = $.KINEMATIC = 'kinematic';

	let bodyTypes = [b2BodyType.b2_dynamicBody, b2BodyType.b2_staticBody, b2BodyType.b2_kinematicBody];

	const Shape = class {
		constructor(sprite) {
			this.sprite = sprite;

			this.def = new b2DefaultShapeDef();
			this.def.enableCustomFiltering = true;
		}

		_init(id, type, geom) {
			// Box2D shape ID pointer object
			this.id = id;

			// ['box', 'polygon', 'roundedPolygon', 'circle', 'capsule', 'segment', 'chain', 'capsuleChain']
			this.type = type;

			this.geom = geom;
		}

		_packData() {
			// workaround that packs:
			// - sprite's unique ID
			// - sensor flag
			// - first shape flag
			// into a single unsigned 32-bit integer, customColor,
			// the only custom property Box2D exposes in debug draw
			const pack24 = this.sprite._uid,
				pack25 = this._isSensor ? 1 : 0,
				pack26 = this._isFirstShape ? 1 : 0,
				packedData = (pack26 << 26) | (pack25 << 25) | pack24;
			// could use other bits for other flags later

			this.def.material.customColor = packedData;
		}

		dispose() {
			const def = this.def,
				geom = this.geom;
			this.def = null;
			this.geom = null;
			try {
				def?.delete();
			} finally {
				geom?.delete();
			}
		}

		delete() {
			try {
				b2DestroyShape(this.id);
			} finally {
				this.dispose();
			}
			const s = this.sprite;
			s._shapes.splice(s._shapes.indexOf(this), 1);
			if (this._isSensor) {
				s.sensors.splice(s.sensors.indexOf(this), 1);
			} else {
				s.colliders.splice(s.colliders.indexOf(this), 1);
			}
			delete shapeDict[this.id.index1];

			if (s._massUndef && s.colliders.length) b2Body_UpdateMassFromShapes(s.bdID);
		}

		scaleBy(scaleX, scaleY) {
			if (scaleY === undefined) scaleY = scaleX;

			let id = this.id,
				type = this.type,
				geom = this.geom;

			if (type == 0) {
				let hw = geom._hw * Math.abs(scaleX),
					hh = geom._hh * Math.abs(scaleY),
					rr;

				if (!geom._rr) geom = b2MakeBox(hw, hh);
				else {
					rr = geom._rr * Math.min(Math.abs(scaleX), Math.abs(scaleY));
					geom = b2MakeRoundedBox(hw, hh, rr);
				}
				b2Shape_SetPolygon(id, geom);
				geom._hw = hw;
				geom._hh = hh;
				geom._rr = rr;
				this._replaceGeom(geom);
			} else if (type == 1) {
				// convex polygon
				let verts = [];
				for (let i = 0; i < geom.count; i++) {
					const v = geom.GetVertex(i);
					try {
						verts.push({ x: v.x * scaleX, y: v.y * scaleY });
					} finally {
						v.delete();
					}
				}
				let hull = b2ComputeHull(verts);
				const rr = geom.radius * Math.min(scaleX, scaleY);
				let updatedGeom;
				try {
					updatedGeom = rr ? b2MakeOffsetRoundedPolygon(hull, ZERO_VEC, ZERO_ROT, rr) : b2MakePolygon(hull, 0);
					b2Shape_SetPolygon(id, updatedGeom);
					this._replaceGeom(updatedGeom);
					updatedGeom = null;
				} finally {
					hull.delete();
					updatedGeom?.delete();
				}
			} else if (type == 3) {
				geom.radius *= Math.abs(scaleX);
				b2Shape_SetCircle(id, geom);
			} else if (type == 4 || type == 7) {
				// capsule (single or capsule chain segment)
				geom.center1.x *= scaleX;
				geom.center1.y *= scaleY;
				geom.center2.x *= scaleX;
				geom.center2.y *= scaleY;
				geom.radius *= Math.min(scaleX, scaleY);
				b2Shape_SetCapsule(id, geom);
			} else if (type == 5) {
				// segment
				geom.point1.x *= scaleX;
				geom.point1.y *= scaleY;
				geom.point2.x *= scaleX;
				geom.point2.y *= scaleY;
				b2Shape_SetSegment(id, geom);
			}
			// type 6 (chain) - handled by sprite's scaleBy, which rescales and sets all segments
		}

		_replaceGeom(geom) {
			const previous = this.geom;
			this.geom = geom;
			if (previous && previous !== geom) previous.delete();
		}

		_enableContactEvents(val = true) {
			if (!this._areContactEventsEnabled) {
				b2Shape_EnableContactEvents(this.id, val);
				this._areContactEventsEnabled = val;
			}
		}

		_enableSensorEvents(val = true) {
			if (!this._areSensorEventsEnabled) {
				b2Shape_EnableSensorEvents(this.id, val);
				this._areSensorEventsEnabled = val;
			}
		}

		_enablePreSolveEvents(val = true) {
			if (!this._arePreSolveEventsEnabled) {
				b2Shape_EnablePreSolveEvents(this.id, val);
				this._arePreSolveEventsEnabled = val;
			}
		}

		get density() {
			return this._density;
		}
		set density(val) {
			this._density = val;
			b2Shape_SetDensity(this.id, val);
		}

		applyWind(strength, angle, drag = 0, lift = 0) {
			const f64 = getScratchF64();
			f64[scratchIndex] = strength * $.cos(angle);
			f64[scratchIndex + 1] = strength * $.sin(angle);
			f64[scratchIndex + 2] = drag;
			f64[scratchIndex + 3] = lift;
			b2Shape_ApplyWindFrom(this.id, scratchPtr, true);
		}
	};

	const Sensor = class extends Shape {
		constructor(sprite) {
			super(sprite);
			this.def.isSensor = this._isSensor = true;
			this._isCollider = false;
			this.def.density = this._density = 0.00000000001;
			this.def.enableSensorEvents = this._areSensorEventsEnabled = true;
		}
	};

	const Collider = class extends Shape {
		constructor(sprite) {
			super(sprite);
			this._isSensor = false;
			this._isCollider = true;

			// same as the sprite's first collider, or else the props stored on the
			// sprite. They're checked for undefined, not falsy, so an explicit 0 is kept
			const first = sprite.colliders[0];
			this._density = first?._density ?? sprite._density ?? 1;
			this._friction = first?._friction ?? sprite._friction ?? 0.5;
			this._restitution = first?._restitution ?? sprite._bounciness ?? 0.2;
			this._rollingResistance = 0;
			this._tangentSpeed = 0;

			this.def.isSensor = false;
			this.def.density = this._density;
			this.def.material.friction = this._friction;
			this.def.material.restitution = this._restitution;
			this.def.material.rollingResistance = 0;
			this.def.material.tangentSpeed = 0;
		}

		get bounciness() {
			return this._restitution;
		}
		set bounciness(val) {
			this._restitution = val;
			b2Shape_SetRestitution(this.id, val);
		}

		get friction() {
			return this._friction;
		}
		set friction(val) {
			this._friction = val;
			b2Shape_SetFriction(this.id, val);
		}

		get rollingResistance() {
			return this._rollingResistance;
		}
		set rollingResistance(val) {
			const material = b2Shape_GetSurfaceMaterial(this.id);
			try {
				material.rollingResistance = this._rollingResistance = val;
				b2Shape_SetSurfaceMaterial(this.id, material);
			} finally {
				material.delete();
			}
		}

		get surfaceSpeed() {
			return this._tangentSpeed;
		}
		set surfaceSpeed(val) {
			const material = b2Shape_GetSurfaceMaterial(this.id);
			try {
				material.tangentSpeed = this._tangentSpeed = val;
				b2Shape_SetSurfaceMaterial(this.id, material);
			} finally {
				material.delete();
			}
		}
	};

	$.Visual = class {
		constructor(x = 0, y = 0) {
			this._isVisual = true;

			this.x = x;
			this.y = y;

			this.ani = null;
			this._img = null;
			this._hasImagery = false;
			this._aniChangeCount = 0;

			this.vx = 0;
			this.vy = 0;
			this.life = Infinity;
		}

		draw() {
			this.x += this.vx * timeScale;
			this.y += this.vy * timeScale;

			if (this.tint) $.tint(this.tint);
			if (this.opacity) $.opacity(this.opacity);

			if (this.ani) {
				$.animation(this.ani, this.x, this.y);
			} else if (this._img) {
				$.image(this._img, this.x, this.y);
			}

			if (this.tint) $.noTint();
			if (this.opacity) $.opacity(1);

			this.life -= timeScale;
		}

		get anis() {
			if (!this._anis) {
				this._anis = new $.Anis(this);
			}
			return this._anis;
		}
		set anis(val) {
			this._anis = val;
		}

		get img() {
			return this._img || this.ani?.frameImage;
		}
		set img(val) {
			if (typeof val == 'string') {
				if (!val.includes('.')) {
					val = new $.EmojiImage(val, this.w);
				} else if (using_p5) {
					return this._setP5Img(val);
				} else val = $.loadImage(val);
			}
			this._img = this._extendImage(val);
			this._hasImagery = true;
			this._makeAutoMesh?.();
		}

		get image() {
			return this._img || this.ani?.frameImage;
		}
		set image(val) {
			this.img = val;
		}

		_extendImage(img) {
			img.offset ??= { x: 0, y: 0 };
			img._scale ??= { x: 1, y: 1 };
			if (!img.scale) {
				Object.defineProperty(img, 'scale', {
					get: () => img._scale,
					set: (val) => {
						if (typeof val == 'number') val = { x: val, y: val };
						img._scale = val;
					}
				});
			}
			return img;
		}

		async _setP5Img(val) {
			// for p5 v2 compatibility
			let img = await $.loadImage(val);
			this._img = this._extendImage(img);
			this._hasImagery = true;
			this._makeAutoMesh?.();
		}

		addAni() {
			let args = [...arguments];
			let ani, name;
			if (args[0] instanceof $.Ani) {
				if (args.length == 1) {
					ani = args[0];
					name = ani.name;
				}
			} else if (args.length >= 2 && typeof args[0] == 'string' && args[1] instanceof $.Ani) {
				name = args[0];
				ani = args[1];
				if (ani._addedToSpriteOrGroup) ani = ani.clone();
				ani.name = name;
			} else {
				ani = new $.Ani(this, ...args);
				name = ani.name;
			}

			if (this._anis) {
				this._anis[name] = ani;
			} else if (this.ani) {
				// Only create anis object if this is not the first animation
				// Add the previously added animation to anis
				this.anis[this.ani.name] = this.ani;
			}

			this.ani = ani;
			this._hasImagery = true;
			ani._addedToSpriteOrGroup = true;

			// this works if the image(s) used for the animation already loaded
			if (this._dimensionsUndef && (ani.w != 1 || ani.h != 1)) {
				if (this.w !== undefined) this.w = ani.w;
				if (this.h !== undefined) this.h = ani.h;
			}
			return ani.promise;
		}

		async addAnis(spriteSheet, frameSize, atlases) {
			let args = [...arguments];

			if (args.length == 3) {
				this.anis.frameSize = frameSize;
			}
			if (args.length >= 2) {
				if (typeof spriteSheet == 'string') {
					spriteSheet = $.loadImage(spriteSheet);
				}
				this.anis.spriteSheet = spriteSheet;
			}
			atlases = args.at(-1);

			let loaders = [];
			for (let name in atlases) {
				let atlas = atlases[name];
				loaders.push(this.addAni(name, atlas));
			}
			return Promise.all(loaders);
		}

		_getAni(name) {
			let ani = this.anis[name];
			if (!ani) {
				const groups = this.groups;
				if (groups) {
					for (let g of groups) {
						ani = g._anis?.[name];
						if (ani) break;
					}
				} else {
					let v = this._visuals;
					ani = v._anis?.[name];
				}
				if (ani) {
					ani = ani.clone();
					ani.name = name;
					this.anis[name] = ani;
				}
			}
			return ani;
		}

		changeAni(name) {
			let ani = this._getAni(name);
			if (!ani) return error('Ani not found: ' + name);
			// reset to frame 0 of that animation
			if (this.resetAniOnChange) ani._frame = 0;
			this.ani = ani;
		}

		playAni(name) {
			return this.playAnis(name);
		}

		async playAnis(...seq) {
			this._aniChangeCount++;
			let loop, stopOnLastAni;
			for (let i = 0; i < seq.length; i++) {
				let phase = seq[i];
				if (typeof phase == 'string') {
					phase = { name: phase };
					seq[i] = phase;
				}
				if (phase.name.length > 1) {
					if (phase.name[0] == '!') {
						phase.name = phase.name.slice(1);
						phase.start = -1;
						phase.end = 0;
					}
					if (phase.name[0] == '<' || phase.name[0] == '>') {
						phase.name = phase.name.slice(1);
						phase.flipX = true;
					}
					if (phase.name[0] == '^') {
						phase.name = phase.name.slice(1);
						phase.flipY = true;
					}
					if (phase.name == '**') {
						loop = true;
						seq = seq.slice(0, -1);
					}
					if (phase.name == ';;') {
						stopOnLastAni = true;
						seq = seq.slice(0, -1);
					}
				}
			}
			let count = this._aniChangeCount;

			do {
				for (let phase of seq) {
					if (!phase.start && seq.length > 1) phase.start = 0;
					await this._playPhase(phase);
				}
			} while (loop && count == this._aniChangeCount);
			if (seq.length != 1 && stopOnLastAni) this.ani.stop();
		}

		_playPhase(phase) {
			return new Promise((resolve) => {
				let { name, start, end, flipX, flipY } = phase;
				this.changeAni(name);

				let ani = this.ani;

				if (flipX) ani.scale.x = -ani.scale.x;
				if (flipY) ani.scale.y = -ani.scale.y;

				if (start < 0) start = ani.length + start;
				if (start !== undefined) {
					ani._frame = start;
				} else {
					// reset so recycled animations don't immediately resolve
					ani._frame = 0;
					ani.playing = true;
				}

				if (end !== undefined) ani.goToFrame(end);
				else if (ani._frame == ani.lastFrame) resolve();

				ani._onComplete = ani._onChange = () => {
					if (flipX) ani.scale.x = -ani.scale.x;
					if (flipY) ani.scale.y = -ani.scale.y;
					ani._onComplete = ani._onChange = null;
					resolve();
				};
			});
		}
	};

	$.Sprite = class extends $.Visual {
		static maxColliders = 128;

		constructor(x, y, w, h, physicsType) {
			super(); // Call Visual constructor

			// using boolean flags is faster than instanceof checks
			this._isSprite = true;

			this.idNum; // not set until the input params are validated

			let args = [...arguments];

			let withSensor = false;
			if (args[0] === null) {
				withSensor = true;
				args.splice(0, 1);
			}

			let group, imagery;

			// first arg was a group to add the sprite to
			// used internally by the group.Sprite class
			if (args[0] !== undefined && args[0]._isGroup) {
				group = args[0];
				args.splice(0, 1);
			}

			withSensor ||= group?.withSensor;

			// first arg is a Ani, animation name, or Q5.Image
			if (
				args[0] !== undefined &&
				(typeof args[0] == 'string' || args[0] instanceof $.Ani || args[0] instanceof Q5.Image)
			) {
				imagery = args[0];
				args.splice(0, 1);
			}

			// invalid
			if (args.length == 1 && typeof args[0] == 'number') {
				throw new FriendlyError('Sprite', 0, [args[0]]);
			}

			// last arg is collider type
			let lastArg = args.at(-1);
			if (typeof lastArg == 'string' && isPhysicsType(lastArg)) {
				physicsType = args.pop();
			} else physicsType = undefined;

			if (!Array.isArray(args[0])) {
				// valid use for creating a box collider:
				// new Sprite(x, y, w, h)
				x = args[0];
				y = args[1];
				w = args[2];
				h = args[3];
			} else {
				// valid use for creating chain/polygon using vertex mode:
				// new Sprite([[x1, y1], [x2, y2], ...])
				x = undefined;
				y = undefined;
				if (Array.isArray(args[1])) {
					throw new FriendlyError('Sprite', 1, [`[[${w}], [${h}]]`]);
				}
				this._vertexMode = true;
			}

			this.idNum = $.q5play.spritesCreated;
			this._uid = 1000 + this.idNum;
			$.q5play.sprites[this._uid] = this;
			$.q5play.spritesCreated++;

			this.groups = [];

			this.joints = [];
			this.joints.deleteAll = () => {
				while (this.joints.length) {
					this.joints.at(-1).delete();
				}
			};

			this.watch;
			this.mod = {};

			this._deleted = false;
			this._visible = true;
			this._pixelPerfect = false;
			this._aniChangeCount = 0;

			// the relationship type this sprite has with other sprites
			// 0 = collides, 1 = passes, 2 = overlaps
			this._relation = {};

			this._collisions = {};
			this._overlappers = {};

			group ??= $.allSprites;
			if (group.physics !== null) {
				for (let g = group; g; g = $.q5play.groups[g.parent]) {
					if (g.autoMesh) {
						this._meshGroup = g;
						this._meshCoverage = g.autoMesh === true ? 0.95 : g.autoMesh;
						this._meshCollider = !withSensor;
						break;
					}
					if (g._isAllSpritesGroup) break;
				}
			}
			this.parent = group._uid;

			this._tile = '';

			this._posX = x;
			this._posY = y;
			this._pos = $.createVector.call($, 0, 0);

			let _this = this;
			Object.defineProperties(this._pos, {
				x: {
					get() {
						return _this.x;
					},
					set(val) {
						_this.x = val;
					}
				},
				y: {
					get() {
						return _this.y;
					},
					set(val) {
						_this.y = val;
					}
				}
			});

			this._canvasPos = $.createVector.call($, 0, 0);

			Object.defineProperties(this._canvasPos, {
				x: {
					get() {
						let x = _this.x - $.camera.x;
						if ($._c2d) x += $.canvas.hw / $.camera._zoom;
						return x;
					}
				},
				y: {
					get() {
						let y = _this.y - $.camera.y;
						if ($._c2d) y += $.canvas.hh / $.camera._zoom;
						return y;
					}
				}
			});

			this._direction = 0;
			this.vx = 0;
			this.vy = 0;
			this._velSynced = true;
			this._vel = $.createVector.call($, 0, 0);
			this._vel._useCache = true;

			this._syncVel = () => {
				const f64 = getScratchF64();
				b2Body_GetLinearVelocityInto(this.bdID, scratchPtr);
				this.vx = f64[scratchIndex];
				this.vy = f64[scratchIndex + 1];
				this._velSynced = true;
			};

			Object.defineProperties(this._vel, {
				x: {
					get() {
						if (!_this._velSynced && _this._physicsEnabled) {
							_this._syncVel();
						}
						return _this.vx;
					},
					set(val) {
						if (_this._physicsEnabled) {
							const y = this.y;
							const f64 = getScratchF64();
							f64[scratchIndex] = val;
							f64[scratchIndex + 1] = y;
							b2Body_SetLinearVelocityFrom(_this.bdID, scratchPtr);
						}
						_this.vx = val;
						this._magCached = this._directionCached = false;
					}
				},
				y: {
					get() {
						if (!_this._velSynced && _this._physicsEnabled) {
							_this._syncVel();
						}
						return _this.vy;
					},
					set(val) {
						if (_this._physicsEnabled) {
							const x = this.x;
							const f64 = getScratchF64();
							f64[scratchIndex] = x;
							f64[scratchIndex + 1] = val;
							b2Body_SetLinearVelocityFrom(_this.bdID, scratchPtr);
						}
						_this.vy = val;
						this._magCached = this._directionCached = false;
					}
				}
			});

			this._heading = 'right';

			this.layer = group._layer ?? this.idNum;

			physicsType ??= group.physics || group.physicsType || 0;
			this.physics = physicsType;

			if (group.physics !== null) {
				const def = new b2DefaultBodyDef();
				try {
					def.type = bodyTypes[this._phys];
					this.bdID = b2CreateBody(wID, def);
				} finally {
					def.delete();
				}
				this._physicsEnabled = true;

				this._shapes = [];
				this.colliders = [];
				this.sensors = [];
				this._hasSensors = false;
			}

			x ??= group.x;
			if (x === undefined) {
				if ($._c2d) x = $.canvas.hw;
				else x = 0;
			}
			y ??= group.y;
			if (y === undefined) {
				if ($._c2d) y = $.canvas.hh;
				else y = 0;
			}

			let forcedBoxShape = false;
			if (w === undefined) {
				w = group.w || group.width || group.d || group.diameter;
				if (!h && !group.d && !group.diameter) {
					h = group.h || group.height;
					forcedBoxShape = true;
				}
			}

			let rr = group.roundedRadius;

			if (typeof x == 'function') x = x(group.length);
			if (typeof y == 'function') y = y(group.length);
			if (typeof w == 'function') w = w(group.length);
			if (typeof h == 'function') h = h(group.length);
			if (typeof rr == 'function') rr = rr(group.length);

			this.pos = { x, y };

			if (!group._isAllSpritesGroup) {
				if (!imagery) {
					for (let _ani in group._anis) {
						imagery = _ani;
						break;
					}
					// Fallback to group image
					if (!imagery) {
						imagery = group._img;
						if (typeof imagery == 'function') {
							imagery = imagery(group.length);
						}
					}
				}
			}
			// temporarily add all the groups the sprite belongs to,
			// since the next section of code could potentially load an
			// animation from one of the sprite's groups
			for (let g = group; g; g = $.q5play.groups[g.parent]) {
				this.groups.push(g);
			}
			this.groups.reverse();

			if (imagery) {
				this._hasImagery = true;

				let v;
				if (typeof imagery == 'string') {
					let ani = this._getAni(imagery);
					if (ani) v = this.ani = ani;
					else if (imagery.length > 1 && imagery.includes('.')) {
						v = this.img = imagery; // if image url
					} else v = this.img = new $.EmojiImage(imagery, w);
				} else if (imagery instanceof Q5.Image) v = this.img = imagery;

				if (v && !w && (v.w != 1 || v.h != 1)) {
					w = v.defaultWidth || v.w;
					h ??= v.defaultHeight || v.h;
				}
			}

			// make groups list empty, the sprite will be "officially" added
			// to its groups after its collider is potentially created
			this.groups = [];

			this._rotation = 0;
			this._rotationSpeed = 0;
			this._bearing = 0;

			this._scale = new Scale();
			this._shouldScale = false;

			Object.defineProperty(this._scale, 'x', {
				get() {
					return this._x;
				},
				set(val) {
					if (!val || val == this._x) return;
					if (_this.watch) _this.mod[26] = true;
					_this.scaleBy(val / this._x, 1);
					this._x = val;
					this._avg = (this._x + this._y) * 0.5;
					_this._shouldScale = this._avg != 1;
				}
			});

			Object.defineProperty(this._scale, 'y', {
				get() {
					return this._y;
				},
				set(val) {
					if (!val || val == this._y) return;
					if (_this.watch) _this.mod[26] = true;
					_this.scaleBy(1, val / this._y);
					this._y = val;
					this._avg = (this._x + this._y) * 0.5;
					_this._shouldScale = this._avg != 1;
				}
			});

			this.fixedCenterOfMass = true;
			this._massUndef = true;
			if (w === undefined) {
				this._dimensionsUndef = true;
				this._widthUndef = true;
				w = 50;
				if (h === undefined) this._heightUndef = true;
			}

			if (forcedBoxShape) h ??= 50;

			if (group.physics !== null) {
				if (!this._vertexMode) {
					args[0] = 0;
					args[1] = 0;
					args[2] = w;
					args[3] = h;
					args[4] ??= rr;
				}
				let meshed = this._meshGroup && this._getMeshImg() ? this.makeMesh(this._meshCoverage) : 0;
				if (!meshed) {
					if (withSensor) this.addSensor(...args);
					else this.addCollider(...args);
				}
			}

			this.prevX = x;
			this.prevY = y;
			this.prevRotation = 0;

			this._debug = false;

			if (!group._isAllSpritesGroup) $.allSprites.push(this);
			group.push(this);

			let gvx = group.vel.x || 0;
			let gvy = group.vel.y || 0;
			if (typeof gvx == 'function') gvx = gvx(group.length - 1);
			if (typeof gvy == 'function') gvy = gvy(group.length - 1);
			if (gvx || gvy) this.vel = { x: gvx, y: gvy };

			let gsc = group.scale;
			if (typeof gsc == 'function') gsc = gsc(group.length - 1);
			this.scale = gsc;

			// inherit properties from group in the order they were added
			// skip props that were already set above
			for (let prop of spriteStdProps) {
				let val = group[prop];
				if (val === undefined) continue;
				if (typeof val == 'function' && isArrowFunction(val)) {
					val = val.call(this, group.length - 1);
				}
				if (typeof val == 'object') {
					if (val instanceof Q5.Color) {
						// make a copy of the color
						this[prop] = $.color(val);
					} else {
						this[prop] = Object.assign({}, val);
					}
				} else {
					this[prop] = val;
				}
			}

			// add custom props
			for (let g of this.groups) {
				// Use cached customKeys if present; otherwise compute once and cache it.
				let keys = g.customKeys;

				if (!keys) {
					keys = [];
					for (let prop in g) {
						if (!Object.prototype.hasOwnProperty.call(g, prop)) continue;
						let c = prop.charCodeAt(0);
						// exclude numeric array indices, built-in group keys, and private internals
						if ((c >= 48 && c <= 57) || groupPropsAll.has(prop) || prop[0] == '_') {
							continue;
						}
						keys.push(prop);
					}
					g.customKeys = keys;
				}

				for (let prop of keys) {
					let val = g[prop];
					if (val === undefined) continue;
					if (typeof val == 'function' && isArrowFunction(val)) {
						val = val.call(this, g.length - 1);
					}
					if (typeof val == 'object') {
						this[prop] = Object.assign({}, val);
					} else {
						this[prop] = val;
					}
				}
			}

			{
				let r = $.random(0.12, 0.96);
				let g = $.random(0.12, 0.96);
				let b = $.random(0.12, 0.96);

				if ($._colorFormat != 1) {
					r *= 255;
					g *= 255;
					b *= 255;
				}

				// "random" color that's not too dark or too light
				this.color ??= $.color(r, g, b);
			}

			this._textFill ??= $.color(0);
			this._textSize ??= $.canvas ? $.textSize() : 12;
			this._autoMeshReady = true;
		}

		static withSensor(x, y, w, h, physicsType) {
			return new $.Sprite(null, ...arguments);
		}

		addCollider(offsetX, offsetY, w, h) {
			if (this._deleted) {
				error("Can't add colliders to a sprite that was deleted.");
				return;
			}

			if (this.watch) this.mod[19] = true;

			const center = this.fixedCenterOfMass ? b2Body_GetLocalCenter(this.bdID) : null;
			try {
				this._add(false, ...arguments);
				if (center) this._fixCenterOfMass(center);
			} finally {
				center?.delete();
			}
		}

		addSensor(offsetX, offsetY, w, h) {
			if (this._deleted) {
				error("Can't add sensors to a sprite that was deleted.");
				return;
			}

			const center = this.fixedCenterOfMass ? b2Body_GetLocalCenter(this.bdID) : null;
			try {
				this._add(true, ...arguments);
				if (center) this._fixCenterOfMass(center);
			} finally {
				center?.delete();
			}
		}

		_getMeshImg() {
			let ani = this.ani;
			let frame = ani?.[ani._frame];
			return this.mask || this._img || (frame instanceof Q5.Image ? frame : ani?.spriteSheet);
		}

		makeMesh(minimumCoverage = 0.95) {
			if (this._deleted) return 0;

			const img = this._getMeshImg();
			if (!img) {
				warn("Can't make a mesh for a sprite that doesn't have an image or animation.");
				return 0;
			}

			// decided now, not when the mesh is ready: replaces the sprite's current shapes
			const asCollider = this._meshCollider ?? this.colliders.length > 0;
			const q = $.q5play;
			const call = (this._meshCall = {
				asCollider,
				replace: (asCollider ? this.colliders : this.sensors).slice(),
				// Calls wait for earlier pending calls before making shapes, because Box2D
				// results depend on creation order for overlapping shapes. Keeps it deterministic.
				after: q._meshTail
			});

			let result =
				img.w == 1 && img.h == 1
					? (img.promise || img).then((image) => this._makeMesh(minimumCoverage, image, call))
					: this._makeMesh(minimumCoverage, img, call);

			if (typeof result?.then == 'function') {
				// never rejects, so a failure can't break loadAll(), which includes the mesh
				result = result.catch((e) => {
					warn('Sprite.makeMesh failed: ' + (e?.message ?? e));
					return 0;
				});
				$._loaders?.push(result);

				const tail = (q._meshTail = result.then(() => {
					if (q._meshTail === tail) q._meshTail = null;
				}));
			}
			return Promise.resolve(result);
		}

		_makeMesh(coverage, img, call) {
			const ani = this.ani,
				frame = ani?.[ani._frame],
				frameIsImage = frame instanceof Q5.Image;
			if (!this.mask && !this._img && frameIsImage) img = frame;

			const px = getImageRGBA(img, ani && !frameIsImage ? frame : null);
			const cacheTarget = ani ? frame : img;
			const cache = () => cacheTarget?._outlineColliderCache;
			if (cacheTarget) cacheTarget._outlineColliderCache = (!px.refreshed && cache()) || new Map();
			let polys = cache()?.get(coverage);

			const finish = (polygons) => {
				// wait for earlier makeMesh calls to finish
				const { after } = call;
				if (after) {
					call.after = null;
					return after.then(() => finish(polygons));
				}
				if (this._deleted || !polygons.length || call !== this._meshCall) return 0;

				const makeColliders = call.asCollider;
				const replaced = call.replace.filter((shape) => this._shapes.includes(shape));

				// New shapes get the physics props stored on the sprite, but props set directly
				// on a replaced shape take priority. They're written to the shape def before the
				// shape is created, so an explicit 0 is kept.
				const prev = replaced[0],
					density = prev?._density ?? this._density,
					friction = prev?._friction ?? this._friction,
					restitution = prev?._restitution ?? this._bounciness,
					rolling = prev?._rollingResistance ?? this._rollingResistance,
					tangent = prev?._tangentSpeed ?? this._surfaceSpeed,
					contactEvents = prev?._areContactEventsEnabled,
					preSolveEvents = prev?._arePreSolveEventsEnabled;

				// changing the shapes resets the mass, so keep one set by the user
				const userMass = this._massUndef ? undefined : this.mass;

				for (const shape of replaced) shape.delete();
				if (!makeColliders && !this.sensors.length) this._hasSensors = false;

				// displayed image size, scale, and offset
				let dw = img.defaultWidth ?? img.width ?? px.w,
					dh = img.defaultHeight ?? img.height ?? px.h,
					sx = img._scale?.x ?? 1,
					sy = img._scale?.y ?? 1,
					ox = img.offset?.x ?? 0,
					oy = img.offset?.y ?? 0;

				if (ani && !this._img) {
					if (ani.defaultWidth > 1) {
						dw = ani.defaultWidth;
						dh = ani.defaultHeight;
					}
					sx = ani._scale._x;
					sy = ani._scale._y;
					ox = ani._offset.x;
					oy = ani._offset.y;
				}
				const kx = (dw / px.w) * sx,
					ky = (dh / px.h) * sy;

				// the sprite's own scale, applied to its shapes when it's set
				const scx = this._scale?._x ?? 1,
					scy = this._scale?._y ?? 1;

				const shapes = this._shapes,
					bdID = this.bdID,
					startingShapeCount = shapes.length;

				if (makeColliders && this.watch) this.mod[19] = true;
				const center = this.fixedCenterOfMass ? b2Body_GetLocalCenter(bdID) : null;
				try {
					for (const poly of polygons) {
						if (shapes.length >= $.Sprite.maxColliders) {
							if (!this._warnedMaxColliders) {
								warn(
									`Sprite has ${shapes.length} colliders and sensors, which is greater than Sprite.maxColliders. Increasing the limit may cause performance issues.`
								);
								this._warnedMaxColliders = true;
							}
							break;
						}

						// image pixels to Box2D meters, centered on the sprite
						const verts = poly.map((p) => ({
							x: (((p.x - px.w * 0.5) * kx + ox) * scx) / meterSize,
							y: (((p.y - px.h * 0.5) * ky + oy) * scy) / meterSize
						}));
						// skip slivers that Box2D would collapse
						if (getOutlineLib().minWidth(verts) < linearSlop * 2) continue;

						const shape = makeColliders ? new Collider(this) : new Sensor(this);
						shape._isFirstShape = shapes.length === 0;
						shape._packData();
						if (makeColliders) {
							const def = shape.def,
								mat = def.material;
							if (density !== undefined) shape._density = def.density = density;
							if (friction !== undefined) shape._friction = mat.friction = friction;
							if (restitution !== undefined) shape._restitution = mat.restitution = restitution;
							if (rolling !== undefined) shape._rollingResistance = mat.rollingResistance = rolling;
							if (tangent !== undefined) shape._tangentSpeed = mat.tangentSpeed = tangent;
						}

						const hull = b2ComputeHull(verts);
						try {
							if (hull.count !== undefined && hull.count < 3) {
								shape.dispose();
								continue;
							}
							const geom = b2MakePolygon(hull, 0);
							const id = b2CreatePolygonShape(bdID, shape.def, geom);
							shape._init(id, 1, geom);
							if (makeColliders) {
								if (contactEvents) shape._enableContactEvents();
								if (preSolveEvents) shape._enablePreSolveEvents();
								this._applyEventFlags(shape);
							}
							shapes.push(shape);
							shapeDict[id.index1] = shape;
						} finally {
							hull.delete();
						}
					}
					if (center) this._fixCenterOfMass(center);
				} finally {
					center?.delete();
				}

				if (userMass !== undefined && shapes.length > startingShapeCount) this.mass = userMass;

				if (!startingShapeCount && shapes.length) {
					this._hw = (this._w = dw) * 0.5;
					this._hh = (this._h = dh) * 0.5;
					this._roundedRadius = 0;
				}

				// the new shapes are all colliders or all sensors
				const made = shapes.length - startingShapeCount;
				(makeColliders ? this.colliders : this.sensors).push(...shapes.slice(startingShapeCount));
				if (!makeColliders && made) this._hasSensors = true;

				// default sensors are copies of the colliders, so they need to be made again
				if (makeColliders && made) {
					const defaults = this.sensors.filter((sensor) => sensor._isDefaultSensor);
					if (defaults.length) {
						for (const sensor of defaults) sensor.delete();
						if (!this.sensors.length) this._hasSensors = false;
						this.addDefaultSensors();
					}
				}
				return made;
			};

			if (polys) return polys.then ? polys.then(finish) : finish(polys);

			const alpha = getImageAlpha(px.data);
			const worker = getOutlineWorker();
			if (!worker) {
				polys = getOutlineLib().computeImageOutlineShapes(alpha, px.w, px.h, coverage);
				cache()?.set(coverage, polys);
				return finish(polys);
			}
			const outlinePromise = computeOutlineShapesInWorker(worker, alpha, px.w, px.h, coverage).then(
				(computed) => {
					cache()?.set(coverage, computed);
					return computed;
				},
				(error) => {
					cache()?.delete(coverage);
					throw error;
				}
			);
			cache()?.set(coverage, outlinePromise);
			return outlinePromise.then(finish);
		}

		// enables the collision events that collides, overlaps, passes, etc. need
		// on a collider that was made after they were set up
		_applyEventFlags(shape) {
			if (this._areContactEventsEnabled) shape._enableContactEvents();
			if (this._arePreSolveEventsEnabled) shape._enablePreSolveEvents();
		}

		_makeAutoMesh() {
			if (this._autoMeshReady && this._meshGroup) this.makeMesh(this._meshCoverage);
		}

		_fixCenterOfMass(center) {
			const data = b2Body_GetMassData(this.bdID);
			try {
				data.center = center;
				b2Body_SetMassData(this.bdID, data);
			} finally {
				data.delete();
			}
		}

		// adds a collider or sensor to the sprite
		// composed of a single shape, several shapes, or a chain
		_add(isSensor, a0, a1, a2, a3, a4) {
			if (this._shapes.length >= $.Sprite.maxColliders) {
				if (!this._warnedMaxColliders) {
					warn(
						`Sprite has ${this._shapes.length} colliders and sensors, which is greater than Sprite.maxColliders. Increasing the limit may cause performance issues.`
					);
					this._warnedMaxColliders = true;
				}
				return;
			}

			let offsetX, offsetY, w, h, path, rr;
			let shape, id, geom, absVerts;
			let originAtCenteroid = true,
				shapes = this._shapes,
				startingShapeCount = shapes.length,
				bdID = this.bdID;

			if (isSensor) shape = new Sensor(this);
			else shape = new Collider(this);

			shape._isFirstShape = startingShapeCount === 0;
			shape._packData();

			if (a2 !== undefined) {
				offsetX = a0;
				offsetY = a1;
			} else {
				offsetX = 0;
				offsetY = 0;
				a2 = a0;
				a3 = a1;
				absVerts = true;
			}

			if (typeof a3 == 'string') {
				rr = a4 || 0;
				path = getRegularPolygon(a2 - rr, a3);
			} else if (typeof a2 == 'object') {
				path = a2;
				rr = a3;
			} else {
				w = a2;
				h = a3;
				rr = a4;
			}
			rr ??= 0;

			if (path) {
				if (!Array.isArray(path)) {
					let tmp = path.absoluteAngles;
					path = path.array;
					path.absoluteAngles = tmp;
				}

				let start,
					vecs = [{ x: 0, y: 0 }],
					isLoop = (vecs.isLoop = false);

				if (typeof path[0] != 'number') {
					let posX, posY;
					let x = 0,
						y = 0;
					for (let i = 0; i < path.length; i++) {
						let p = path[i];
						x = p[0] ?? p.x;
						y = p[1] ?? p.y;

						if (absVerts) {
							if (i == 0) {
								start = { x, y };
								posX = x;
								posY = y;
								continue;
							}
							x -= posX;
							y -= posY;
						}

						vecs.push({ x, y });
					}
					if (!absVerts) originAtCenteroid = false;
				} else {
					let rep = 1;
					if (path.length % 2) rep = path[path.length - 1];
					let mod = rep > 0 ? 1 : -1;
					rep = Math.abs(rep);
					let ang = 0,
						x = 0,
						y = 0;
					for (let i = 0; i < rep; i++) {
						for (let j = 0; j < path.length - 1; j += 2) {
							let len = path[j];
							if (!path.absoluteAngles) ang += path[j + 1];
							else ang = path[j + 1];
							x += len * $.cos(ang);
							y += len * $.sin(ang);
							vecs.push({ x, y });
						}
						ang *= mod;
					}
					if (path.absoluteAngles) originAtCenteroid = false;
				}

				let isConvex = false;
				if (
					isSlop(Math.abs(vecs[0].x) - Math.abs(vecs.at(-1).x)) &&
					isSlop(Math.abs(vecs[0].y) - Math.abs(vecs.at(-1).y))
				) {
					vecs.isLoop = isLoop = true;
					originAtCenteroid = true;
					if (this._isConvexPoly(vecs.slice(0, -1))) isConvex = true;
				}

				if (originAtCenteroid) {
					// the centroid relative to the first vertex
					let recenterX = 0,
						recenterY = 0;
					// use centroid of a triangle method to get average of all vertices
					// it's the same way Box2D calculates default center of mass
					let sumX = 0,
						sumY = 0;

					let vl = vecs.length;
					// last vertex is same as first
					if (isLoop || isConvex) vl--;
					for (let i = 0; i < vl; i++) {
						sumX += vecs[i].x;
						sumY += vecs[i].y;
					}
					recenterX = sumX / vl;
					recenterY = sumY / vl;

					for (let i = 0; i < vecs.length; i++) {
						let vec = vecs[i];
						vecs[i] = {
							x: (vec.x + offsetX - recenterX) / meterSize,
							y: (vec.y + offsetY - recenterY) / meterSize
						};
					}

					if (absVerts) {
						this.pos = [start.x + recenterX, start.y + recenterY];
					}
				} else {
					for (let i = 0; i < vecs.length; i++) {
						let vec = vecs[i];
						vecs[i] = {
							x: (vec.x + offsetX) / meterSize,
							y: (vec.y + offsetY) / meterSize
						};
					}
				}

				if (isLoop && isConvex && vecs.length - 1 <= 8) {
					let hull = b2ComputeHull(vecs.slice(0, -1));
					try {
						if (rr) {
							geom = b2MakeOffsetRoundedPolygon(hull, ZERO_VEC, ZERO_ROT, rr / meterSize);
						} else geom = b2MakePolygon(hull, 0);
						id = b2CreatePolygonShape(bdID, shape.def, geom);
						shape._init(id, 1, geom);
					} finally {
						hull.delete();
					}
				} else {
					if (vecs.length == 2) {
						if (!rr) {
							if (this._phys == 0) this.physics = 1;
							geom = new b2Segment();
							geom.point1 = TEMP_VEC.Set(vecs[0].x, vecs[0].y);
							geom.point2 = TEMP_VEC.Set(vecs[1].x, vecs[1].y);
							id = b2CreateSegmentShape(bdID, shape.def, geom);
							shape._init(id, 5, geom);
						} else {
							geom = new b2Capsule();
							geom.center1 = TEMP_VEC.Set(vecs[0].x, vecs[0].y);
							geom.center2 = TEMP_VEC.Set(vecs[1].x, vecs[1].y);
							geom.radius = rr / meterSize;
							id = b2CreateCapsuleShape(bdID, shape.def, geom);
							shape._init(id, 4, geom);
						}
					} else if (rr || isLoop || this._phys == 2) {
						// make a capsule chain
						for (let i = 1; i < vecs.length; i++) {
							geom = new b2Capsule();
							geom.center1 = TEMP_VEC.Set(vecs[i - 1].x, vecs[i - 1].y);
							geom.center2 = TEMP_VEC.Set(vecs[i].x, vecs[i].y);
							geom.radius = rr ? rr / meterSize : 0.02;
							id = b2CreateCapsuleShape(bdID, shape.def, geom);
							let sh = new Collider(this);
							sh._init(id, 7, geom);
							shapes.push(sh);
							shapeDict[id.index1] = sh;
						}
						shape = null;
						this.isSuperFast = true;
						this._hasCapsuleChain = true;
						this.strokeWeight = 0;
					} else {
						// make a segment chain
						if (!isLoop && this._phys == 0) this.physics = 1;
						let packedData = shape.def.material.customColor;

						shape.def.delete();
						shape.def = new b2DefaultChainDef();
						setChainPoints(shape.def, vecs, vecs.isLoop);
						shape.def.SetMaterials([{ customColor: packedData }]);

						id = b2CreateChain(bdID, shape.def);
						shape._init(id, 6);
						shape.friction = 0.5;
						shape._points = vecs.map((v) => ({ x: v.x, y: v.y }));
						shape._isLoopChain = vecs.isLoop;
						this._chain = shape;

						let count = b2Chain_GetSegmentCount(id);
						let segments = b2Chain_GetSegments(id, count);
						for (let segID of segments) {
							let sh = new Collider(this);
							sh._init(segID, 6);
							sh.friction = 0.5;
							shapes.push(sh);
							shapeDict[segID.index1] = sh;
						}
						this._hasChain = true;
						shape = null; // don't add chain parent to the shapes array
					}
				}
			} else {
				w ??= 50;
				h ??= w;

				if (a3 === undefined) {
					geom = new b2Circle();
					geom.center = scaleTo(offsetX, offsetY);
					geom.radius = (w * 0.5) / meterSize;

					id = b2CreateCircleShape(bdID, shape.def, geom);
					shape._init(id, 3, geom);
				} else {
					let hw = (w * 0.5) / meterSize;
					let hh = (h * 0.5) / meterSize;
					let _rr = rr / meterSize;

					if (rr) {
						hw = Math.max(hw - _rr, 0.001);
						hh = Math.max(hh - _rr, 0.001);
					}

					if (offsetX || offsetY) {
						let offset = scaleTo(offsetX, offsetY);

						if (!rr) geom = b2MakeOffsetBox(hw, hh, offset, ZERO_ROT);
						else {
							geom = b2MakeOffsetRoundedBox(hw, hh, offset, ZERO_ROT, _rr);
						}
					} else {
						if (!rr) geom = b2MakeBox(hw, hh);
						else geom = b2MakeRoundedBox(hw, hh, _rr);
					}

					geom._hw = hw;
					geom._hh = hh;
					geom._rr = _rr;

					id = b2CreatePolygonShape(bdID, shape.def, geom);
					shape._init(id, 0, geom);
				}

				// TODO: use AABB to get extents
				if (!shapes.length) {
					this._w = w;
					this._hw = w * 0.5;
					this._h = h;
					this._hh = h * 0.5;
					this._roundedRadius = rr;
				}
			}

			if (shape) {
				shapes.push(shape);
				shapeDict[id.index1] = shape;
			}

			// Categorize all newly created shapes into colliders or sensors arrays
			for (let i = startingShapeCount; i < shapes.length; i++) {
				let newShape = shapes[i];
				if (newShape._isSensor) {
					this.sensors.push(newShape);
					this._hasSensors = true;
				} else {
					this.colliders.push(newShape);
					this._applyEventFlags(newShape);
				}
			}
		}

		deleteColliders() {
			while (this.colliders.length) {
				this.colliders.at(-1).delete();
			}
			this.mass = 0;
		}

		deleteSensors() {
			while (this.sensors.length) {
				this.sensors.at(-1).delete();
			}
			this._hasSensors = false;
		}

		/*
		 * Clones the collider's props to be transferred to a new collider.
		 */
		_cloneBodyProps() {
			let body = {};
			let props = [
				'bounciness',
				'density',
				'drag',
				'friction',
				'heading',
				'isSuperFast',
				'rotation',
				'rotationDrag',
				'rotationLock',
				'rotationSpeed',
				'scale',
				'vel',
				'x',
				'y'
			];
			// if mass or dimensions were defined by the user,
			// then the mass setting should be copied to the new body
			// else the new body's mass should be calculated based
			// on its dimensions
			if (!this._massUndef || !this._dimensionsUndef) {
				props.push('mass');
			}
			for (let prop of props) {
				if (typeof this[prop] == 'object') {
					body[prop] = Object.assign({}, this[prop]);
				} else {
					body[prop] = this[prop];
				}
			}
			return body;
		}

		get allowSleeping() {
			return b2Body_IsSleepingEnabled(this.bdID);
		}
		set allowSleeping(val) {
			if (this.watch) this.mod[5] = true;
			b2Body_EnableSleeping(this.bdID, val);
		}

		// Physics props like bounciness are stored on the sprite as well as
		// on its colliders. So they can be set while the sprite has no
		// colliders, like when its mesh is still being made, and are used by
		// the colliders made later.
		get bounciness() {
			return this.colliders[0]?.bounciness ?? this._bounciness ?? 0;
		}
		set bounciness(val) {
			if (this.watch) this.mod[7] = true;
			this._bounciness = val;
			for (let collider of this.colliders) {
				collider.bounciness = val;
			}
		}

		get physicsEnabled() {
			return this._physicsEnabled;
		}
		set physicsEnabled(val) {
			if (this.watch) this.mod[20] = true;
			if (val) b2Body_Enable(this.bdID);
			else b2Body_Disable(this.bdID);
			this._physicsEnabled = val;
		}

		get physicsType() {
			return this.physics;
		}
		set physicsType(val) {
			this.physics = val;
		}

		get physics() {
			return $.Sprite.types[this._phys];
		}
		set physics(val) {
			if (val == this._phys) return;

			if (typeof val == 'string') {
				val = val.toLowerCase();
				let c = val[0];
				if (c == 'd') val = 0;
				if (c == 's') val = 1;
				if (c == 'k') val = 2;
			}

			if (val == this._phys) return;

			if (this._deleted) {
				throw new Error('Cannot change the collider type of a sprite that was deleted.');
			}

			if (this.watch) this.mod[8] = true;

			if (this.bdID) b2Body_SetType(this.bdID, bodyTypes[val]);
			this._phys = val;
		}

		_parseColor(val) {
			// false if color was copied with Object.assign
			if (val instanceof Q5.Color) {
				return val;
			} else if (typeof val != 'object' && val.length == 1) {
				return colorPal(val);
			}
			return $.color(val);
		}

		get color() {
			return this._color;
		}
		set color(val) {
			if (this.watch) this.mod[9] = true;
			this._color = this._parseColor(val);
		}

		get colour() {
			return this._color;
		}
		set colour(val) {
			this.color = val;
		}

		get fill() {
			return this._color;
		}
		set fill(val) {
			this.color = val;
		}

		get stroke() {
			return this._stroke;
		}
		set stroke(val) {
			if (this.watch) this.mod[29] = true;
			this._stroke = this._parseColor(val);
		}

		get strokeWeight() {
			return this._strokeWeight;
		}
		set strokeWeight(val) {
			if (this.watch) this.mod[30] = true;
			this._strokeWeight = val;

			const sw = val / meterSize,
				hsw = sw * 0.5,
				qsw = sw * 0.25,
				hswScaled = val * 0.5;
			this._strokeWeightData = [sw, hsw, qsw, hswScaled];
		}

		get textFill() {
			return this._textFill;
		}
		set textFill(val) {
			if (this.watch) this.mod[32] = true;
			this._textFill = this._parseColor(val);
		}

		get textStroke() {
			return this._textStroke;
		}
		set textStroke(val) {
			if (this.watch) this.mod[34] = true;
			this._textStroke = this._parseColor(val);
		}

		get textStrokeWeight() {
			return this._textStrokeWeight;
		}
		set textStrokeWeight(val) {
			if (this.watch) this.mod[35] = true;
			this._textStrokeWeight = val;
		}

		get textSize() {
			return this._textSize;
		}
		set textSize(val) {
			if (this.watch) this.mod[33] = true;
			this._textSize = val;
		}

		get tile() {
			return this._tile;
		}
		set tile(val) {
			if (this.watch) this.mod[36] = true;
			this._tile = val;
			tileDict[val] = this;
		}

		get bearing() {
			return this._bearing;
		}
		set bearing(val) {
			if (this.watch) this.mod[6] = true;
			this._bearing = val;
		}

		get debug() {
			return this._debug;
		}
		set debug(val) {
			if (this.watch) this.mod[10] = true;
			this._debug = val;
		}

		get deleted() {
			return this._deleted;
		}
		set deleted(val) {
			if (val) this.delete();
		}

		get density() {
			return this._shapes[0]?.density ?? this._density ?? 1;
		}
		set density(val) {
			if (this.watch) this.mod[11] = true;
			this._density = val;
			for (let shape of this._shapes) {
				shape.density = val;
			}
		}

		_getDirectionAngle(name) {
			name = name.toLowerCase().replaceAll(/[ _-]/g, '');
			let dirs = {
				up: -90,
				down: 90,
				left: 180,
				right: 0,
				upright: -45,
				rightup: -45,
				upleft: -135,
				leftup: -135,
				downright: 45,
				rightdown: 45,
				downleft: 135,
				leftdown: 135,
				forward: this.rotation,
				backward: this.rotation + 180
			};
			let val = dirs[name];
			if ($._angleMode == 'radians') val *= DEGTORAD;
			return val;
		}

		get direction() {
			return this._vel.direction();
		}
		set direction(val) {
			if (this.watch) this.mod[12] = true;
			if (typeof val == 'string') {
				this._heading = val;
				val = this._getDirectionAngle(val);
			}
			const speed = this._vel.mag();
			if (speed) {
				this.__setVel($.cos(val) * speed, $.sin(val) * speed);
				this._vel._magCached = false;
			}
			this._vel._direction = val;
			this._vel._directionCached = true;
		}

		get drag() {
			return b2Body_GetLinearDamping(this.bdID);
		}
		set drag(val) {
			if (this.watch) this.mod[13] = true;
			b2Body_SetLinearDamping(this.bdID, val);
		}

		get draw() {
			return this._display;
		}
		set draw(val) {
			this._userDefinedDraw = true;
			this._draw = val;
		}

		get friction() {
			return this.colliders[0]?.friction ?? this._friction ?? 0.5;
		}
		set friction(val) {
			if (this.watch) this.mod[14] = true;
			this._friction = val;
			for (let collider of this.colliders) {
				collider.friction = val;
			}
		}

		get heading() {
			return this._heading;
		}
		set heading(val) {
			this.direction = val;
		}

		get isSuperFast() {
			return b2Body_IsBullet(this.bdID);
		}
		set isSuperFast(val) {
			if (this.watch) this.mod[16] = true;
			b2Body_SetBullet(this.bdID, val);
		}

		get layer() {
			return this._layer;
		}
		set layer(val) {
			if (this.watch) this.mod[17] = true;
			this._layer = val;

			if (val > $.allSprites._topLayer) {
				$.allSprites._topLayer = val;
			}
		}

		get life() {
			return this._life;
		}
		set life(val) {
			if (this.watch) this.mod[18] = true;
			this._life = val;
		}

		get mass() {
			return b2Body_GetMass(this.bdID);
		}
		set mass(val) {
			if (this.watch) this.mod[19] = true;
			const data = b2Body_GetMassData(this.bdID);
			try {
				data.mass = val > 0 ? val : 0.00000001;
				b2Body_SetMassData(this.bdID, data);
				delete this._massUndef;
			} finally {
				data.delete();
			}
		}

		resetMass() {
			if (this.watch) this.mod[19] = true;
			const center = b2Body_GetLocalCenter(this.bdID);
			try {
				b2Body_UpdateMassFromShapes(this.bdID);

				const data = b2Body_GetMassData(this.bdID);
				try {
					data.center = center;
					b2Body_SetMassData(this.bdID, data);
				} finally {
					data.delete();
				}
			} finally {
				center.delete();
			}
		}

		get centerOfMass() {
			const data = b2Body_GetMassData(this.bdID);
			try {
				return { x: data.center.x, y: data.center.y };
			} finally {
				data.delete();
			}
		}
		set centerOfMass(val) {
			const data = b2Body_GetMassData(this.bdID);
			try {
				data.center = scaleTo(val[0] ?? val.x, val[1] ?? val.y);
				b2Body_SetMassData(this.bdID, data);
			} finally {
				data.delete();
			}
		}

		get opacity() {
			return this._opacity ?? 1;
		}
		set opacity(val) {
			if (this.watch) this.mod[41] = true;
			this._opacity = val;
		}

		get previousX() {
			return this.prevX;
		}

		get previousY() {
			return this.prevY;
		}

		get previousRotation() {
			return this.prevRotation;
		}

		get pixelPerfect() {
			return this._pixelPerfect;
		}
		set pixelPerfect(val) {
			if (this.watch) this.mod[22] = true;
			this._pixelPerfect = val;
		}

		get rollingResistance() {
			return this.colliders[0]?.rollingResistance ?? this._rollingResistance ?? 0;
		}
		set rollingResistance(val) {
			if (this.watch) this.mod[27] = true;
			this._rollingResistance = val;
			for (let collider of this.colliders) {
				collider.rollingResistance = val;
			}
		}

		get rotation() {
			if (!this._physicsEnabled || !usePhysics) return this._rotation || 0;
			const f64 = getScratchF64();
			b2Body_GetRotationInto(this.bdID, scratchPtr);
			let val = Math.atan2(f64[scratchIndex + 1], f64[scratchIndex]);
			if ($._angleMode == DEGREES) val = $.degrees(val);
			if (friendlyRounding) val = fixRoundAngular(val);
			return (this._rotation = val);
		}
		set rotation(val) {
			this._rotation = val;

			if (this._physicsEnabled) {
				if ($._angleMode == DEGREES) val = (val % 360) * DEGTORAD;
				const f64 = getScratchF64();
				b2Body_GetPositionInto(this.bdID, scratchPtr);
				b2Body_SetTransformXY(this.bdID, f64[scratchIndex], f64[scratchIndex + 1], Math.cos(val), Math.sin(val));
			}
		}

		get rotationDrag() {
			return b2Body_GetAngularDamping(this.bdID);
		}
		set rotationDrag(val) {
			if (this.watch) this.mod[24] = true;
			b2Body_SetAngularDamping(this.bdID, val);
		}

		get rotationLock() {
			if (this._physicsEnabled) return b2Body_IsFixedRotation(this.bdID);
			return this._rotationLock;
		}
		set rotationLock(val) {
			if (this.watch) this.mod[25] = true;
			this._rotationLock = val;
			if (!this._physicsEnabled) return;
			b2Body_SetFixedRotation(this.bdID, val);
		}

		get rotationSpeed() {
			if (this._physicsEnabled) {
				let val = b2Body_GetAngularVelocity(this.bdID) / 60;
				return $._angleMode == DEGREES ? $.degrees(val) : val;
			}
			return this._rotationSpeed;
		}
		set rotationSpeed(val) {
			if (this._physicsEnabled) {
				val *= 60;
				if ($._angleMode == DEGREES) val *= DEGTORAD;
				b2Body_SetAngularVelocity(this.bdID, val);
			} else this._rotationSpeed = val;
		}

		scaleBy(x, y) {
			if (y === undefined) y = x;

			const ax = Math.abs(x),
				ay = Math.abs(y);

			if (this._shapes) {
				for (let shape of this._shapes) {
					shape.scaleBy(x, y);
				}
			}

			if (this._hasChain) this._rebuildChain(x, y);

			this._w *= ax;
			this._hw *= ax;
			if (this._h) {
				this._h *= ay;
				this._hh *= ay;
			}
		}

		_rebuildChain(scaleX, scaleY) {
			const chain = this._chain;
			const shapes = this._shapes;

			// save properties from existing segments before removing them
			const firstCollider = this.colliders[0];
			const savedFriction = firstCollider?._friction ?? 0.5;
			const savedSurfaceSpeed = firstCollider?._tangentSpeed ?? 0;
			const savedBounciness = firstCollider?._restitution ?? 0.2;
			// negate surfaceSpeed when the chain is flipped (odd number of axes negated)
			const newSurfaceSpeed = scaleX * scaleY < 0 ? -savedSurfaceSpeed : savedSurfaceSpeed;

			// scale the stored points (already in Box2D meter coordinates)
			for (let p of chain._points) {
				p.x *= scaleX;
				p.y *= scaleY;
			}

			// when an odd number of axes are negated, the winding order reverses,
			// flipping the collision normal; reverse the point order to compensate
			if (scaleX * scaleY < 0) chain._points.reverse();

			// clean up old chain segment JS references
			for (let i = shapes.length - 1; i >= 0; i--) {
				if (shapes[i].type === 6) {
					delete shapeDict[shapes[i].id.index1];
					shapes[i].dispose();
					this.colliders.splice(this.colliders.indexOf(shapes[i]), 1);
					shapes.splice(i, 1);
				}
			}

			// destroy old chain (Box2D frees all segment physics objects)
			b2DestroyChain(chain.id);

			// recompute packed material data
			const packedData = ((chain._isFirstShape ? 1 : 0) << 26) | this._uid;

			// create new chain with scaled points
			const chainDef = new b2DefaultChainDef();
			let newId;
			try {
				setChainPoints(chainDef, chain._points, chain._isLoopChain);
				chainDef.SetMaterials([{ customColor: packedData }]);
				newId = b2CreateChain(this.bdID, chainDef);
			} finally {
				chainDef.delete();
			}
			chain._init(newId, 6);
			chain.friction = savedFriction;
			chain._tangentSpeed = newSurfaceSpeed;

			// register new chain segments with restored properties
			const count = b2Chain_GetSegmentCount(newId);
			const segments = b2Chain_GetSegments(newId, count);
			for (let segID of segments) {
				let sh = new Collider(this);
				sh._init(segID, 6);
				sh.friction = savedFriction;
				sh.bounciness = savedBounciness;
				if (newSurfaceSpeed) sh.surfaceSpeed = newSurfaceSpeed;
				shapes.push(sh);
				this.colliders.push(sh);
				this._applyEventFlags(sh);
				shapeDict[segID.index1] = sh;
			}
		}

		get scale() {
			return this._scale;
		}
		set scale(val) {
			let sc = this._scale;

			let x, y;

			if (typeof val == 'number') {
				x = val || 0.01;
				y = val || 0.01;
			} else {
				x = val.x ?? val[0] ?? sc._x;
				y = val.y ?? val[1] ?? sc._y;
			}

			if (x == sc._x && y == sc._y) return;

			if (this.watch) this.mod[26] = true;

			this.scaleBy(x / sc._x, y / sc._y);

			sc._x = x;
			sc._y = y;
			sc._avg = (x + y) * 0.5;
			this._shouldScale = sc._avg != 1;
		}

		get sleeping() {
			return !b2Body_IsAwake(this.bdID);
		}
		set sleeping(val) {
			if (this.watch) this.mod[28] = true;
			b2Body_SetAwake(this.bdID, !val);
		}

		get sleepThreshold() {
			return b2Body_GetSleepThreshold(wID);
		}
		set sleepThreshold(val) {
			b2Body_SetSleepThreshold(wID, val);
		}

		get speed() {
			return this._vel.mag();
		}
		set speed(val) {
			if (!val) this.__setVel(0, 0);
			else {
				const mag = this._vel.mag();
				if (mag > 0) {
					this.__setVel((this._vel.x / mag) * val, (this._vel.y / mag) * val);
				} else {
					const dir = this._vel.direction();
					this.__setVel($.cos(dir) * val, $.sin(dir) * val);
				}
			}
			this._vel._mag = val;
			this._vel._magCached = true;
		}

		setSpeedAndDirection(speed, direction) {
			this.__setVel($.cos(direction) * speed, $.sin(direction) * speed);
			this._vel._mag = speed;
			this._vel._direction = direction;
			this._vel._magCached = this._vel._directionCached = true;
		}

		get surfaceSpeed() {
			return this.colliders[0]?.surfaceSpeed ?? this._surfaceSpeed ?? 0;
		}
		set surfaceSpeed(val) {
			if (this.watch) this.mod[21] = true;
			if (this._hasCapsuleChain) {
				return error('Can not set surfaceSpeed of a capsule chain.');
			}
			this._surfaceSpeed = val;
			if (this._hasChain) this._chain.surfaceSpeed = val;
			for (let collider of this.colliders) {
				collider.surfaceSpeed = val;
			}
		}

		get tint() {
			return this._tint;
		}
		set tint(val) {
			if (this.watch) this.mod[38] = true;
			this._tint = this._parseColor(val);
		}

		get visible() {
			return this._visible;
		}
		set visible(val) {
			if (this.watch) this.mod[39] = true;
			this._visible = val;
		}

		get x() {
			let val = this._posX;
			if (this._hasCapsuleChain) {
				const f64 = getScratchF64();
				b2Body_GetPositionInto(this.bdID, scratchPtr);
				val = f64[scratchIndex] * meterSize;
			}
			return friendlyRounding ? fixRound(val) : val;
		}
		set x(val) {
			this._posX = val;

			if (this._physicsEnabled) {
				b2Body_SetAwake(this.bdID, true);
				const y = this.y;
				const f64 = getScratchF64();
				b2Body_GetRotationInto(this.bdID, scratchPtr);
				b2Body_SetTransformXY(this.bdID, val / meterSize, y / meterSize, f64[scratchIndex], f64[scratchIndex + 1]);
			}
		}

		get y() {
			let val = this._posY;
			if (this._hasCapsuleChain) {
				const f64 = getScratchF64();
				b2Body_GetPositionInto(this.bdID, scratchPtr);
				val = f64[scratchIndex + 1] * meterSize;
			}
			return friendlyRounding ? fixRound(val) : val;
		}
		set y(val) {
			this._posY = val;

			if (this._physicsEnabled) {
				b2Body_SetAwake(this.bdID, true);
				const x = this.x;
				const f64 = getScratchF64();
				b2Body_GetRotationInto(this.bdID, scratchPtr);
				b2Body_SetTransformXY(this.bdID, x / meterSize, val / meterSize, f64[scratchIndex], f64[scratchIndex + 1]);
			}
		}

		get pos() {
			return { x: this._posX, y: this._posY };
		}
		set pos(val) {
			if (val == $.mouse && !$.mouse.isActive) return;
			let x = val[0] ?? val.x;
			let y = val[1] ?? val.y;
			if (this._physicsEnabled) {
				b2Body_SetAwake(this.bdID, true);
				const f64 = getScratchF64();
				b2Body_GetRotationInto(this.bdID, scratchPtr);
				b2Body_SetTransformXY(this.bdID, x / meterSize, y / meterSize, f64[scratchIndex], f64[scratchIndex + 1]);
			}
			this._posX = x;
			this._posY = y;
		}

		get position() {
			return this._pos;
		}
		set position(val) {
			this.pos = val;
		}

		get canvasPos() {
			return this._canvasPos;
		}

		get w() {
			return this._w;
		}
		set w(val) {
			if (val < 0) val = 0.01;
			if (val == this._w) return;
			if (this.watch) this.mod[40] = true;

			this.scaleBy(val / this._w, 1);
			delete this._widthUndef;
			delete this._dimensionsUndef;
		}

		get hw() {
			return this._hw;
		}
		set hw(val) {
			throw new FriendlyError('Sprite.hw');
		}

		get width() {
			return this._w;
		}
		set width(val) {
			this.w = val;
		}

		get halfWidth() {
			return this.hw;
		}
		set halfWidth(val) {
			throw new FriendlyError('Sprite.hw');
		}

		get h() {
			return this._h || this._w;
		}
		set h(val) {
			if (val < 0) val = 0.01;
			if (val == this._h) return;
			if (this.watch) this.mod[15] = true;
			this.scaleBy(1, val / this._h);
			delete this._heightUndef;
			delete this._dimensionsUndef;
		}

		get hh() {
			return this._hh || this._hw;
		}
		set hh(val) {
			throw new FriendlyError('Sprite.hh');
		}

		get height() {
			return this.h;
		}
		set height(val) {
			this.h = val;
		}

		get halfHeight() {
			return this.hh;
		}
		set halfHeight(val) {
			throw new FriendlyError('Sprite.hh');
		}

		get d() {
			return this._w;
		}
		set d(val) {
			if (val < 0) val = 0.01;
			// if same size and already a circle, do nothing
			if (this._w == val && this._shapes[0]?.type == 3) return;

			if (this.watch) this.mod[40] = true;

			if (this._dimensionsUndef || this._shapes[0]?.type != 3) {
				while (this._shapes.length) {
					this._shapes.at(-1).delete();
				}
				this._add(false, 0, 0, val);
				this._dimensionsUndef = false;
				this._w = val;
				this._hw = val * 0.5;
			} else {
				this.scaleBy(val / this._w);
			}
		}

		get diameter() {
			return this._w;
		}
		set diameter(val) {
			this.d = val;
		}

		get roundedRadius() {
			return this._roundedRadius;
		}
		set roundedRadius(val) {
			if (val == this._roundedRadius) return;

			this._roundedRadius = val;
			if (this.watch) this.mod[37] = true;

			while (this._shapes.length) {
				this._shapes.at(-1).delete();
			}
			this._add(false, 0, 0, this._w, this._h, val);
		}

		/*
		 * Validates convexity.
		 */
		_isConvexPoly(vecs) {
			loopk: for (let k = 0; k < 2; k++) {
				if (k == 1) vecs = vecs.reverse();
				for (let i = 0; i < vecs.length; ++i) {
					const i1 = i,
						i2 = i < vecs.length - 1 ? i1 + 1 : 0,
						p = vecs[i1],
						e = { x: vecs[i2].x - p.x, y: vecs[i2].y - p.y };

					for (let j = 0; j < vecs.length; ++j) {
						if (j == i1 || j == i2) {
							continue;
						}

						const v = { x: vecs[j].x - p.x, y: vecs[j].y - p.y },
							c = e.x * v.y - e.y * v.x;
						if (c < 0.0) {
							if (k == 0) continue loopk;
							else return false;
						}
					}
				}
				break;
			}
			return true;
		}

		get update() {
			return this._update;
		}
		set update(val) {
			this._customUpdate = val;
		}

		get vel() {
			return this._vel;
		}
		set vel(val) {
			this._setVel(val[0] ?? val.x, val[1] ?? val.y);
		}

		get velocity() {
			return this._vel;
		}
		set velocity(val) {
			this.vel = val;
		}

		_setVel(x, y) {
			if (this._physicsEnabled) {
				const f64 = getScratchF64();
				f64[scratchIndex] = x;
				f64[scratchIndex + 1] = y;
				b2Body_SetLinearVelocityFrom(this.bdID, scratchPtr);
			}
			this.vx = x;
			this.vy = y;
			this._velSynced = true;
			this._vel._magCached = this._vel._directionCached = false;
		}

		__setVel(x, y) {
			if (this._physicsEnabled) {
				const f64 = getScratchF64();
				f64[scratchIndex] = x;
				f64[scratchIndex + 1] = y;
				b2Body_SetLinearVelocityFrom(this.bdID, scratchPtr);
			}
			this.vx = x;
			this.vy = y;
			this._velSynced = true;
		}

		get grabbable() {
			return this._grabbable;
		}
		set grabbable(val) {
			this._grabbable = val;
			$.pointers.grabTracking = true;
		}

		get gravityScale() {
			return b2Body_GetGravityScale(this.bdID);
		}
		set gravityScale(val) {
			if (this.watch) this.mod[42] = true;
			b2Body_SetGravityScale(this.bdID, val);
			this.sleeping = false;
		}

		_update() {
			if (this._customUpdate) this._customUpdate();
			this.prevX = this._posX;
			this.prevY = this._posY;
			this.prevRotation = this._rotation;
			if (this.autoUpdate) this.autoUpdate = null;
		}

		_step() {
			this.life -= timeScale;
			if (this._life <= 0) {
				this.delete();
			} else if (!this._physicsEnabled || !usePhysics) {
				this._posX += this.vx * timeScale;
				this._posY += this.vy * timeScale;
				this._rotation += this._rotationSpeed * timeScale;
			}

			if (this.watch) {
				if (this._posX != this.prevX) this.mod[0] = this.mod[2] = true;
				if (this._posY != this.prevY) this.mod[1] = this.mod[2] = true;
				if (this._rotation != this.prevRotation) {
					this.mod[3] = this.mod[4] = true;
				}
			}

			if (this._destArrivalTime !== undefined && $.world.physicsTime >= this._destArrivalTime) {
				const x = this._posX,
					y = this._posY,
					prevX = this.prevX,
					prevY = this.prevY,
					destX = this._destX,
					destY = this._destY;

				const destReachedX =
					destX === undefined || (destX >= Math.min(prevX, x) - visualSlop && destX <= Math.max(prevX, x) + visualSlop);
				const destReachedY =
					destY === undefined || (destY >= Math.min(prevY, y) - visualSlop && destY <= Math.max(prevY, y) + visualSlop);
				const destReached = destReachedX && destReachedY;

				if (destReached) {
					this._setVel(0, 0);
					this.rotationSpeed = 0;
					this.pos = [this._destX ?? this._posX, this._destY ?? this._posY];
				}

				if (this._destResolve) {
					this._destResolve(destReached);
					this._destResolve = undefined;
				}

				this._destX = this._destY = this._destRot = this._destArrivalTime = undefined;
			}

			if (this._destRotArrivalTime !== undefined && $.world.physicsTime >= this._destRotArrivalTime) {
				const isDeg = $._angleMode == DEGREES,
					full = isDeg ? 360 : $.TWO_PI,
					half = isDeg ? 180 : Math.PI,
					prevRot = this.prevRotation,
					currRot = this.rotation,
					destRot = this._destRot;

				// normalize destRot to [-half, half) to match this.rotation's range
				let nd = ((destRot % full) + full) % full;
				if (nd >= half) nd -= full;

				// when the sprite crosses the ±half boundary, prevRot and currRot jump
				// by ~full°; invert the range check so nd is tested against the arc that
				// was actually traversed rather than the gap between them
				const crossed180 = Math.abs(prevRot - currRot) > half;
				const rotReached = crossed180
					? nd >= Math.max(prevRot, currRot) - visualSlop || nd <= Math.min(prevRot, currRot) + visualSlop
					: nd >= Math.min(prevRot, currRot) - visualSlop && nd <= Math.max(prevRot, currRot) + visualSlop;

				if (rotReached) {
					this.rotationSpeed = 0;
					this.rotation = nd;
				}

				if (this._destRotationResolve) {
					this._destRotationResolve(rotReached);
					this._destRotationResolve = undefined;
				}

				this._destRot = this._destRotArrivalTime = undefined;
			}

			if (!this._physicsEnabled && !this._deleted) {
				this._stepOrbit();
				return;
			}

			this.__step();
			this._stepOrbit();
		}

		//      a -> b
		// sprite -> sprite
		// sprite -> group
		//  group -> group
		__step() {
			// for each type of collision and overlap event
			const a = this;
			let b;
			for (const event in eventTypes) {
				const ledgerA = a[event];
				for (const k in ledgerA) {
					if (k >= 1000) {
						// if a is group or a is sprite and a._uid >= k
						if (a._isGroup || a._uid >= k) continue;
						b = $.q5play.sprites[k];
					} else {
						// if a is group and a._uid >= k
						if (a._isGroup && a._uid >= k) continue;
						b = $.q5play.groups[k];
					}

					const ledgerB = b[event];

					const v = ledgerA[k] + 1;
					if (!b || v == 0 || v == -2) {
						delete ledgerA[k];
						if (b) delete ledgerB[a._uid];
						continue;
					}
					ledgerA[k] = v;
					ledgerB[a._uid] = v;
				}
			}
		}

		___step() {
			const a = this;
			let b, contactType, checkOverlaps, cb;
			let checkCollisions = true;
			for (const event in eventTypes) {
				const ledgerA = a[event];
				for (const k in ledgerA) {
					if (k >= 1000) {
						if (a._isGroup || a._uid >= k) continue;
						b = $.q5play.sprites[k];
					} else {
						if (a._isGroup && a._uid >= k) continue;
						b = $.q5play.groups[k];
					}

					// contact callbacks can only be called between sprites
					if (a._isGroup || b?._isGroup) continue;

					// is there even a chance that a contact callback exists?
					checkOverlaps = a._relation[b._uid] == 2 || b._relation[a._uid] == 2;
					if ((checkCollisions && checkOverlaps !== false) || (!checkCollisions && checkOverlaps !== true)) {
						continue;
					}

					const v = ledgerA[k];
					for (let i = 0; i < 3; i++) {
						if (i == 0 && v != 1 && v != -3) continue;
						if (i == 1 && v == -1) continue;
						if (i == 2 && v >= 1) continue;
						contactType = eventTypes[event][i];

						const ledger = $.q5play[contactType];

						const la = ledger[a._uid];
						if (la) {
							cb = la[b._uid];
							if (cb) cb.call(a, a, b, v);
							for (const g of b.groups) {
								cb = la[g._uid];
								if (cb) cb.call(a, a, b, v);
							}
						}

						const lb = ledger[b._uid];
						if (lb) {
							cb = lb[a._uid];
							if (cb) cb.call(b, b, a, v);
							for (const g of a.groups) {
								cb = lb[g._uid];
								if (cb && (!la || cb != la[g._uid])) {
									cb.call(b, b, a, v);
								}
							}
						}
					}
				}
				checkCollisions = false;
			}

			// all of q5play's references to a deleted sprite can be deleted
			// only if the sprite was not colliding or overlapping with
			// anything or its last collided and overlapped events were handled
			if (this._deleted) {
				if (Object.keys(this._collisions).length == 0 && Object.keys(this._overlappers).length == 0) {
					if (this._isSprite) delete $.q5play.sprites[this._uid];
					else delete $.q5play.groups[this._uid];

					// remove contact events
					for (let eventType in eventTypes) {
						for (let contactType of eventTypes[eventType]) {
							delete $.q5play[contactType][this._uid];
						}
					}
				}
			}
		}

		/*
		 * Applies translation, rotation, and scaling
		 * before the sprite's `draw` function is called.
		 */
		_display() {
			for (let j of this.joints) {
				if (!j.visible) {
					j.visible ??= true;
					continue;
				}
				if (this._uid == j.spriteA._uid) {
					if (!j.spriteB._visible || this.layer <= j.spriteB.layer) {
						j._display();
					}
				} else if (!j.spriteA._visible || this.layer < j.spriteA.layer) {
					j._display();
				}
			}

			if (!this._hasImagery && !this._userDefinedDraw) return;

			let x = this._posX,
				y = this._posY;

			if (this._pixelPerfect) {
				let w, h;
				if (this.ani?.length) {
					w = this.ani[this.ani._frame].w;
					h = this.ani[this.ani._frame].h;
				} else if (this._img) {
					w = this._img.defaultWidth ?? this._img.width;
					h = this._img.defaultHeight ?? this._img.height;
				} else {
					return;
				}
				if (w % 2 == 0) x = Math.round(x);
				else x = Math.round(x - 0.5) + 0.5;
				if (h % 2 == 0) y = Math.round(y);
				else y = Math.round(y - 0.5) + 0.5;
			}

			if (this._opacity == 0) return;

			if (cameraOn) $.pushMatrix();

			$.translate(x, y);

			let rot = this._rotation;
			if (rot) {
				$.rotate(rot);
			}

			if (this._shouldScale) {
				$.scale(this._scale._x, this._scale._y);
			}

			if (this._tint) $.tint(this._tint);
			if (this._opacity) $.opacity(this._opacity);

			this._draw();

			if (cameraOn) $.popMatrix();
			else $.resetMatrix();

			if (this._tint) $.noTint();
			if (this._opacity) $.opacity(1);

			this._cameraActiveWhenDrawn = cameraOn;
			if (!$.camera.isActive) $.camera._wasOff = true;

			this._visible = true;
			$.q5play.spritesDrawn++;
			if (this.autoDraw) this.autoDraw = null;
		}

		// default draw
		_draw() {
			if (this.ani) {
				let g = this.ani;

				if (g._scale._avg != 1) $.scale(g._scale._x, g._scale._y);

				$.animation(g, g._offset.x, g._offset.y);
			} else if (this._img) {
				let g = this._img;

				let sc = g._scale;
				if (sc.x != 1 || sc.y != 1) $.scale(sc.x, sc.y);

				$.image(g, g.offset.x, g.offset.y);
			}
		}

		_applyForce(x, y, pointX, pointY, count, scaled) {
			if (typeof x == 'number' && (count == 1 || typeof y != 'number')) {
				pointY = pointX;
				pointX = y;
				y = $.sin(this._bearing) * x;
				x = $.cos(this._bearing) * x;
			} else if (count == 2 && typeof y != 'number') {
				pointX = y;
				y = undefined;
			}
			if (Array.isArray(x)) {
				y = x[1];
				x = x[0];
			} else {
				if (typeof x == 'object') {
					y = x.y;
					x = x.x;
				}
				x = x || 0;
				y = y || 0;
			}
			const hasPoint = pointX !== undefined;
			if (hasPoint) {
				if (Array.isArray(pointX)) {
					pointY = pointX[1];
					pointX = pointX[0];
				} else {
					if (typeof pointX == 'object') {
						pointY = pointX.y;
						pointX = pointX.x;
					}
					pointX = pointX || 0;
					pointY = pointY || 0;
				}
			}
			const mass = scaled ? this.mass : 1;
			const f64 = getScratchF64();
			f64[scratchIndex] = x * mass;
			f64[scratchIndex + 1] = y * mass;
			if (hasPoint) {
				f64[scratchIndex + 2] = pointX / meterSize;
				f64[scratchIndex + 3] = pointY / meterSize;
				b2Body_ApplyForceFrom(this.bdID, scratchPtr, true);
			} else b2Body_ApplyForceToCenterFrom(this.bdID, scratchPtr, true);
		}

		applyForce(x, y, pointX, pointY) {
			this._applyForce(x, y, pointX, pointY, arguments.length, false);
		}

		applyForceScaled(x, y, pointX, pointY) {
			this._applyForce(x, y, pointX, pointY, arguments.length, true);
		}

		attractTo(x, y, force) {
			if (this._phys != 0) {
				error('attractTo can only be used on sprites with dynamic physics bodies');
				return;
			}
			if (typeof x != 'number') {
				let obj = x;
				if (!obj || (obj == $.mouse && !$.mouse.isActive)) return;
				force = y;
				y = obj.y;
				x = obj.x;
			}
			if (this.x == x && this.y == y) return;

			let a = y - this.y;
			let b = x - this.x;
			let c = Math.sqrt(a * a + b * b);

			let percent = (force || 1) / c;

			const f64 = getScratchF64();
			f64[scratchIndex] = b * percent;
			f64[scratchIndex + 1] = a * percent;
			b2Body_ApplyForceToCenterFrom(this.bdID, scratchPtr, true);
		}

		repelFrom(x, y, force) {
			if (this._phys != 0) {
				error('repelFrom can only be used on sprites with dynamic colliders');
				return;
			}
			if (typeof x != 'number') {
				let pos = x;
				if (!pos || (pos == $.mouse && !$.mouse.isActive)) return;
				force = y;
				y = pos.y;
				x = pos.x;
			}
			this.attractTo(x, y, -(force || 1));
		}

		applyTorque(val) {
			b2Body_ApplyTorque(this.bdID, val, true);
		}

		applyWind(strength, angle, drag = 0, lift = 0) {
			const f64 = getScratchF64();
			f64[scratchIndex] = strength * $.cos(angle);
			f64[scratchIndex + 1] = strength * $.sin(angle);
			f64[scratchIndex + 2] = drag;
			f64[scratchIndex + 3] = lift;
			for (let shape of this._shapes) {
				b2Shape_ApplyWindFrom(shape.id, scratchPtr, true);
			}
		}

		applyBuoyancy(fluidPosition, fluidNormal, fluidVelocity, angularDrag = 0.5, linearDrag = 0.5, density = 1) {
			const normalX = fluidNormal ? (fluidNormal.x ?? fluidNormal[0]) : 0;
			const normalY = fluidNormal ? (fluidNormal.y ?? fluidNormal[1]) : -1;
			const surfaceX = fluidPosition.x ?? fluidPosition[0];
			const surfaceY = fluidPosition.y ?? fluidPosition[1];
			const velocityX = fluidVelocity ? (fluidVelocity.x ?? fluidVelocity[0]) : 0;
			const velocityY = fluidVelocity ? (fluidVelocity.y ?? fluidVelocity[1]) : 0;
			const f64 = getScratchF64();
			f64[scratchIndex] = normalX;
			f64[scratchIndex + 1] = normalY;
			f64[scratchIndex + 2] = surfaceX / meterSize;
			f64[scratchIndex + 3] = surfaceY / meterSize;
			f64[scratchIndex + 4] = density;
			f64[scratchIndex + 5] = velocityX;
			f64[scratchIndex + 6] = velocityY;
			f64[scratchIndex + 7] = linearDrag;
			f64[scratchIndex + 8] = angularDrag;
			for (let shape of this._shapes) {
				b2Shape_ApplyBuoyancyFrom(shape.id, scratchPtr, true);
			}
		}

		move(distance, direction, speed) {
			if (!distance) return;

			if (typeof direction == 'string') {
				this._heading = direction;
				direction = this._getDirectionAngle(direction);
			}
			direction ??= this.direction;

			const x = $.cos(direction) * distance + this.x,
				y = $.sin(direction) * distance + this.y;
			return this.moveTo(x, y, speed);
		}

		moveTo(x, y, speed) {
			if (x === undefined && (y === undefined || y === null)) return;

			if (x !== null && x !== undefined && typeof x != 'number') {
				let pos = x;
				if (pos == $.mouse && !$.mouse.isActive) return;
				speed = y;
				y = pos.y;
				x = pos.x;
			}

			const moveX = x !== null && x !== undefined;
			const moveY = y !== null && y !== undefined;

			speed ||= this.speed || 1;

			const dist =
				moveX && moveY
					? Math.hypot(x - this._posX, y - this._posY)
					: moveX
						? Math.abs(x - this._posX)
						: Math.abs(y - this._posY);

			if (this._destResolve) {
				this._destResolve(false);
				this._destResolve = undefined;
			}

			this._destX = moveX ? x : undefined;
			this._destY = moveY ? y : undefined;
			this._destArrivalTime = $.world.physicsTime + dist / (speed * $.world._updateRate);

			if (dist > 0) {
				if (moveX && moveY) {
					this.setSpeedAndDirection(speed, $.atan2(y - this.y, x - this.x));
				} else if (moveX) {
					this._setVel(x > this._posX ? speed : -speed, this.vy);
				} else {
					this._setVel(this.vx, y > this._posY ? speed : -speed);
				}
			}

			if ($._py) return new Promise((resolve) => (this._destResolve = resolve));

			return {
				then: (onFulfilled) => {
					this._destResolve = onFulfilled;
				}
			};
		}

		moveTowards(x, y, tracking) {
			if (x === undefined) return;

			if (typeof x != 'number' && x !== null) {
				let pos = x;
				if (pos == $.mouse && !$.mouse.isActive) return;
				tracking = y;
				y = pos.y;
				x = pos.x;
			}
			tracking ??= 0.1;

			let velX, velY;

			if (x !== null && x !== undefined) {
				let diffX = x - this.x;
				if (!isSlop(diffX)) {
					velX = diffX * tracking;
				} else velX = 0;
			} else velX = this.vx;
			if (y !== null && y !== undefined) {
				let diffY = y - this.y;
				if (!isSlop(diffY)) {
					velY = diffY * tracking;
				} else velY = 0;
			} else velY = this.vy;

			this._setVel(velX, velY);
		}

		angleTo(x, y, facing = 0) {
			if (typeof x == 'object') {
				facing = y || 0;
				y = x.y;
				x = x.x;
			}
			// if the sprite is too close to the position, don't rotate
			if (Math.abs(x - this.x) < 0.01 && Math.abs(y - this.y) < 0.01) {
				return this.rotation;
			}
			return $.atan2(y - this.y, x - this.x) + facing;
		}

		angleDistTo(x, y, facing = 0) {
			if (typeof x == 'object') {
				facing = y || 0;
				y = x.y;
				x = x.x;
			}
			// if the sprite is too close to the position, don't rotate
			if (Math.abs(x - this.x) < 0.01 && Math.abs(y - this.y) < 0.01) {
				return 0;
			}
			return minAngleDist($.atan2(y - this.y, x - this.x) + facing, this.rotation);
		}

		rotateTo(angle, speed) {
			let args = arguments;
			let x, y, facing;
			if (typeof args[0] != 'number') {
				x = args[0].x;
				y = args[0].y;
				speed = args[1];
				facing = args[2];
			} else if (arguments.length > 2) {
				x = args[0];
				y = args[1];
				speed = args[2];
				facing = args[3];
			}

			if (x !== undefined) angle = this.angleTo(x, y, facing);

			const full = $._angleMode == DEGREES ? 360 : $.TWO_PI;
			let angleDist = (angle - this.rotation) % full;
			if (angleDist < 0 && speed > 0) angleDist += full;
			if (angleDist > 0 && speed < 0) angleDist -= full;

			return this.rotate(angleDist, speed);
		}

		rotateMinTo(angle, speed, facing) {
			let args = arguments;
			let x, y;
			if (typeof args[0] != 'number') {
				x = args[0].x;
				y = args[0].y;
				speed = args[1];
				facing = args[2];
			} else if (args.length > 2) {
				x = args[0];
				y = args[1];
				speed = args[2];
				facing = args[3];
			}

			if (x !== undefined) angle = this.angleTo(x, y, facing);

			return this.rotate(minAngleDist(angle, this.rotation), speed);
		}

		rotate(angleDist, speed) {
			if (Math.abs(angleDist) <= angularSlop) return;

			speed ||= this.rotationSpeed || 1;
			speed = Math.abs(speed) * Math.sign(angleDist);

			// cap speed so the sprite doesn't overshoot the destination in one physics step
			if (Math.abs(speed) > Math.abs(angleDist)) speed = angleDist;

			this._destRotArrivalTime = $.world.physicsTime + Math.abs(angleDist) / (Math.abs(speed) * $.world._updateRate);

			this._destRot = this.rotation + angleDist;

			if (this._destRotationResolve) {
				this._destRotationResolve(false);
				this._destRotationResolve = undefined;
			}

			this.rotationSpeed = speed;

			if ($._py) return new Promise((resolve) => (this._destRotationResolve = resolve));

			return {
				then: (onFulfilled) => {
					this._destRotationResolve = onFulfilled;
				}
			};
		}

		rotateTowards(angle, tracking) {
			let args = arguments;
			let x, y, facing;
			if (typeof args[0] != 'number') {
				x = args[0].x;
				y = args[0].y;
				tracking = args[1];
				facing = args[2];
			} else if (arguments.length > 2) {
				x = args[0];
				y = args[1];
				tracking = args[2];
				facing = args[3];
			}

			if (x !== undefined) angle = this.angleDistTo(x, y, facing);
			else angle -= this.rotation;

			tracking ??= 0.1;
			this.rotationSpeed = angle * tracking;
		}

		_applyOrbit(orbitStep, rate, maxForce) {
			if (this._phys != 0 || !this._physicsEnabled || !(maxForce > 0)) return;

			const a = rate * 60 * orbitStep.dt;
			const cosM1 = $.cos(a) - 1;
			const sin = $.sin(a);
			const maxSq = maxForce * maxForce;

			const dx = this.x - orbitStep.cx;
			const dy = this.y - orbitStep.cy;
			const m = this.mass * orbitStep.gain;

			if (!this._velSynced) this._syncVel();
			let fx = ((cosM1 * dx - sin * dy) * orbitStep.k + orbitStep.cvx - this.vx) * m;
			let fy = ((sin * dx + cosM1 * dy) * orbitStep.k + orbitStep.cvy - this.vy) * m;

			const magSq = fx * fx + fy * fy;
			if (magSq > maxSq) {
				const scale = maxForce / Math.sqrt(magSq);
				fx *= scale;
				fy *= scale;
			}

			const f64 = getScratchF64();
			f64[scratchIndex] = fx;
			f64[scratchIndex + 1] = fy;
			b2Body_ApplyForceToCenterFrom(this.bdID, scratchPtr, true);
		}

		applyOrbit(rate = 1, maxForce = 20) {
			this._applyOrbit(this.groups.at(-1)?._getOrbitStep(), rate, maxForce);
		}

		get orbitSpeed() {
			return this._orbitSpeed ?? 0;
		}

		set orbitSpeed(val) {
			this._endOrbitBy(false);
			this._orbitSpeed = val;
			if (val === 0) this._orbitStop(this._orbitSpin);
		}

		get orbitSpin() {
			return this._orbitSpin ?? false;
		}

		set orbitSpin(val) {
			this._orbitSpin = !!val;
			if (!this._orbitSpin && !this._deleted) this.rotationSpeed = 0;
		}

		_endOrbitBy(completed) {
			const s = this._orbitState;
			if (!s) return;
			this._orbitState = null;
			if (s.resolve) {
				s.resolve(completed);
				s.resolve = null;
			}
		}

		_orbitStop(spin = false) {
			if (this._deleted) return;
			this._setVel(0, 0);
			if (spin) this.rotationSpeed = 0;
		}

		_orbitVel(speed = 0, spin = false) {
			if (this._deleted) return;
			const orbitStep = this.groups.at(-1)?._getOrbitStep();
			if (!orbitStep) return;

			const a = speed * 60 * orbitStep.dt;
			const cosM1 = $.cos(a) - 1;
			const sin = $.sin(a);
			const dx = this.x - orbitStep.cx;
			const dy = this.y - orbitStep.cy;

			this._setVel(
				(cosM1 * dx - sin * dy) * orbitStep.k + orbitStep.cvx,
				(sin * dx + cosM1 * dy) * orbitStep.k + orbitStep.cvy
			);
			this.rotationSpeed = spin ? speed : 0;
		}

		_orbitNext() {
			const s = this._orbitState;
			if (!s) return;
			if (s.left <= 0 || this._deleted) {
				this._orbitStop(s.spin);
				this._endOrbitBy(!this._deleted);
				return;
			}
			const dt = $.world._timeStep || 1 / 60;
			const step = Math.min(s.left, Math.abs(s.speed) * 60 * dt);
			s.left -= step;
			this._orbitVel((step * s.dir) / (60 * dt), s.spin);
		}

		orbit(angle, speed = 1, spin = false) {
			this._endOrbitBy(false);
			this._orbitStop(this._orbitSpin);
			this._orbitSpeed = 0;

			if (!angle || !speed || this._deleted) {
				this._orbitStop(spin);
				const reached = !angle && !this._deleted;
				if ($._py) return Promise.resolve(reached);
				return { then: (onFulfilled) => onFulfilled(reached) };
			}

			const state = {
				left: Math.abs(angle),
				dir: Math.sign(angle),
				speed: Math.abs(speed),
				spin: !!spin
			};
			this._orbitState = state;
			this._orbitNext();

			if ($._py) return new Promise((resolve) => (state.resolve = resolve));

			return {
				then: (onFulfilled) => {
					state.resolve = onFulfilled;
				}
			};
		}

		_stepOrbit() {
			if (this._deleted) return;
			if (this._orbitState) this._orbitNext();
			else if (this._orbitSpeed) this._orbitVel(this._orbitSpeed, this._orbitSpin);
		}

		transformTowards(x, y, rotation, tracking = 0.1) {
			if (x === undefined) return;

			if (typeof x != 'number') {
				let pos = x;
				if (pos == $.mouse && !$.mouse.isActive) return;
				tracking = rotation ?? tracking;
				rotation = y;
				y = pos.y;
				x = pos.x;
			}

			const t = new b2Transform();
			try {
				const position = t.p;
				position.Set((x ?? this._posX) / meterSize, (y ?? this._posY) / meterSize);
				rotation ??= this._rotation;
				if ($._angleMode == DEGREES) rotation = (rotation % 360) * DEGTORAD;
				t.q.SetAngle(rotation);
				b2Body_SetTargetTransform(this.bdID, t, $.world._timeStep / tracking, true);
			} finally {
				t.delete();
			}
		}

		delete() {
			if (this._deleted) return;
			this._deleted = true;
			this._endOrbitBy(false);
			if (this.watch) this.mod[23] = true;

			this.joints.deleteAll();

			for (const shape of this._shapes ?? []) {
				delete shapeDict[shape.id.index1];
				shape.dispose();
			}
			this._chain?.dispose();

			if (this.bdID != undefined) b2DestroyBody(this.bdID);

			// when deleted from the world also remove all the sprite
			// from all its groups
			for (let g of this.groups) {
				g.remove(this);
			}
		}

		toString() {
			return 's' + this.idNum;
		}

		_setContactCB(target, cb, contactType, eventType) {
			let type;
			if (contactType == 0) type = eventTypes._collisions[eventType];
			else type = eventTypes._overlappers[eventType];

			let ledger = $.q5play[type];

			let l = (ledger[this._uid] ??= {});

			if (l[target._uid] == cb) return;
			l[target._uid] = cb;

			l = ledger[target._uid];
			if (!l || !l[this._uid]) return;
			delete l[this._uid];
			if (Object.keys(l).length == 0) {
				delete ledger[target._uid];
			}
		}

		_validateCollideParams(target, cb) {
			if (!target) {
				throw new FriendlyError('Sprite.collide', 2);
			}
			if (!target._isSprite && !target._isGroup) {
				throw new FriendlyError('Sprite.collide', 0, [target]);
			}
			if (cb && typeof cb != 'function') {
				throw new FriendlyError('Sprite.collide', 1, [cb]);
			}
		}

		/**
		 * What should happen when this sprite
		 * contacts the target sprite/group?
		 * @param r the relationship value:
		 * - collide is 0 or undefined (default)
		 * - pass is 1
		 * - overlap is 2
		 */
		_ensureContactRelationship(target, r) {
			if (this._relation[target._uid] !== r) {
				this._relation[target._uid] = r;
			}
			if (target._relation[this._uid] !== r) {
				target._relation[this._uid] = r;
				if (target._isGroup) {
					for (let s of target) {
						s._relation[this._uid] = r;
						this._relation[s._uid] = r;
					}
				}
			}

			if (r) return;

			if (!this._arePreSolveEventsEnabled) {
				for (let collider of this.colliders) {
					collider._enablePreSolveEvents();
				}
				this._arePreSolveEventsEnabled = true;
			}
			if (target._isGroup) {
				for (let s of target) {
					if (!s._arePreSolveEventsEnabled) {
						for (let collider of s.colliders) {
							collider._enablePreSolveEvents();
						}
						s._arePreSolveEventsEnabled = true;
					}
				}
			} else if (!target._arePreSolveEventsEnabled) {
				for (let collider of target.colliders) {
					collider._enablePreSolveEvents();
				}
				target._arePreSolveEventsEnabled = true;
			}
		}

		_ensureCollide(target) {
			this._ensureContactRelationship(target, 0);

			// the flags are also used for colliders made later, like a mesh
			// that isn't ready yet, see _applyEventFlags
			if (!this._areContactEventsEnabled) {
				for (let collider of this.colliders) {
					collider._enableContactEvents();
				}
				this._areContactEventsEnabled = true;
			}
			if (!target._areContactEventsEnabled) {
				if (target._isGroup) {
					for (let s of target) {
						for (let collider of s.colliders) {
							collider._enableContactEvents();
						}
						s._areContactEventsEnabled = true;
					}
				} else {
					for (let collider of target.colliders) {
						collider._enableContactEvents();
					}
					target._areContactEventsEnabled = true;
				}
			}
		}

		collide(target, callback) {
			return this.collides(target, callback);
		}

		collides(target, callback) {
			this._validateCollideParams(target, callback);
			this._ensureCollide(target);
			if (callback) this._setContactCB(target, callback, 0, 0);
			return this._collisions[target._uid] == 1 || this._collisions[target._uid] <= -3;
		}

		colliding(target, callback) {
			this._validateCollideParams(target, callback);
			this._ensureCollide(target);
			if (callback) this._setContactCB(target, callback, 0, 1);
			let val = this._collisions[target._uid];
			if (val <= -3) return 1;
			return val > 0 ? val : 0;
		}

		collided(target, callback) {
			this._validateCollideParams(target, callback);
			this._ensureCollide(target);
			if (callback) this._setContactCB(target, callback, 0, 2);
			return this._collisions[target._uid] <= -1;
		}

		_validateOverlapParams(target, cb) {
			if (!target) {
				throw new FriendlyError('Sprite.overlap', 2);
			}
			if (!target._isSprite && !target._isGroup) {
				throw new FriendlyError('Sprite.overlap', 0, [target]);
			}
			if (cb && typeof cb != 'function') {
				throw new FriendlyError('Sprite.overlap', 1, [cb]);
			}
		}

		pass(target) {
			this._ensureContactRelationship(target, 1);
		}

		passes(target) {
			this._ensureContactRelationship(target, 1);
		}

		_ensureOverlap(target) {
			this._ensureContactRelationship(target, 2);

			if (!this._hasSensors) this.addDefaultSensors();

			if (!target._hasSensors) {
				if (target._isSprite) {
					target.addDefaultSensors();
				} else {
					for (let s of target) {
						if (!s._hasSensors) s.addDefaultSensors();
					}
					target._hasSensors = true;
				}
			}
		}

		overlap(target, callback) {
			return this.overlaps(target, callback);
		}

		overlaps(target, callback) {
			this._validateOverlapParams(target, callback);
			this._ensureOverlap(target);
			if (callback) this._setContactCB(target, callback, 1, 0);
			return this._overlappers[target._uid] == 1 || this._overlappers[target._uid] <= -3;
		}

		overlapping(target, callback) {
			this._validateOverlapParams(target, callback);
			this._ensureOverlap(target);
			if (callback) this._setContactCB(target, callback, 1, 1);
			let val = this._overlappers[target._uid];
			if (val <= -3) return 1;
			return val > 0 ? val : 0;
		}

		overlapped(target, callback) {
			this._validateOverlapParams(target, callback);
			this._ensureOverlap(target);
			if (callback) this._setContactCB(target, callback, 1, 2);
			return this._overlappers[target._uid] <= -1;
		}

		addDefaultSensors() {
			if (this.colliders.length == 0) {
				this.addSensor(0, 0, 50, 50);
				const sensor = this.sensors.at(-1);
				if (sensor) sensor._isDefaultSensor = true;
				return;
			}

			let bdID = this.bdID;
			for (let collider of this.colliders) {
				let shape = new Sensor(this);
				shape._isDefaultSensor = true;
				shape._packData();

				let type = collider.type,
					geom,
					id;
				if (type == 0 || type == 1) {
					const source = collider.geom;
					geom = new b2Polygon();
					geom.count = source.count;
					geom.radius = source.radius;
					geom.centroid.Set(source.centroid.x, source.centroid.y);
					geom._hw = source._hw;
					geom._hh = source._hh;
					geom._rr = source._rr;
					for (let i = 0; i < source.count; i++) {
						const vertex = source.GetVertex(i),
							normal = source.GetNormal(i);
						try {
							geom.SetVertex(i, vertex);
							geom.SetNormal(i, normal);
						} finally {
							vertex.delete();
							normal.delete();
						}
					}
					id = b2CreatePolygonShape(bdID, shape.def, geom);
					shape._init(id, type, geom);
				} else if (type == 3) {
					const source = collider.geom;
					geom = new b2Circle();
					geom.center.Set(source.center.x, source.center.y);
					geom.radius = source.radius;
					id = b2CreateCircleShape(bdID, shape.def, geom);
					shape._init(id, 3, geom);
				}

				this._shapes.push(shape);
				this.sensors.push(shape);
				shapeDict[id.index1] = shape;
			}
			this._hasSensors = true;
		}

		distTo(o) {
			return $.dist(this.x, this.y, o.x, o.y);
		}

		distanceTo(o) {
			return $.dist(this.x, this.y, o.x, o.y);
		}
	};

	// can be used to convert sprite data to binary netcode
	$.Sprite.propTypes = {
		x: 'Float64', // 0
		y: 'Float64', // 1
		vel: 'Vec2', // 2
		rotation: 'number', // 3
		rotationSpeed: 'number', // 4
		allowSleeping: 'boolean', // 5
		bearing: 'number', // 6
		bounciness: 'number', // 7
		type: 'Uint8', // 8
		color: 'color', // 9
		debug: 'boolean', // 10
		density: 'number', // 11
		direction: 'number', // 12
		drag: 'number', // 13
		friction: 'number', // 14
		h: 'number', // 15 (height)
		isSuperFast: 'boolean', // 16
		layer: 'number', // 17
		life: 'Int32', // 18
		mass: 'number', // 19
		physicsEnabled: 'boolean', // 20
		surfaceSpeed: 'number', // 21
		pixelPerfect: 'boolean', // 22
		deleted: 'boolean', // 23
		rotationDrag: 'number', // 24
		rotationLock: 'boolean', // 25
		scale: 'Vec2', // 26
		rollingResistance: 'number', // 27
		sleeping: 'boolean', // 28
		stroke: 'color', // 29
		strokeWeight: 'number', // 30
		text: 'string', // 31
		textFill: 'color', // 32
		textSize: 'number', // 33
		textStroke: 'color', // 34
		textStrokeWeight: 'number', // 35
		tile: 'string', // 36
		roundedRadius: 'number', // 37
		tint: 'color', // 38
		visible: 'boolean', // 39
		w: 'number', // 40 (width)
		opacity: 'number', // 41
		gravityScale: 'number' // 42
	};

	$.Sprite.props = Object.keys($.Sprite.propTypes);

	// includes duplicates of some properties
	$.Sprite.propsAll = $.Sprite.props.concat([
		'autoDraw',
		'autoUpdate',
		'colour',
		'd',
		'diameter',
		'fill',
		'height',
		'heading',
		'resetAniOnChange',
		'speed',
		'width'
	]);

	$.Sprite.types = [$.DYN, $.STA, $.KIN];

	// prettier-ignore
	const spriteSkips = new Set(['ani','d','diameter','h','height','physics','scale','tile','w','width','vel','x','y','roundedRadius']);
	// exclude props that are inherited in a special way or not traits
	const spriteStdProps = $.Sprite.propsAll.filter((p) => !spriteSkips.has(p));

	// prettier-ignore
	const groupStructuralKeys = new Set(['add','anis','contains','Group','idNum','length','mod','mouse','p','parent','Sprite','subgroups','Visual']);
	const groupProps = [...$.Sprite.propsAll, ...groupStructuralKeys, 'autoCull', 'autoMesh', 'joinTiles', 'withSensor'];
	const groupPropsAll = new Set([...groupProps, 'ani', 'velocity']);
	const groupDescriptorSkips = new Set(['tile', 'scale', 'width', 'height', 'diameter']);
	const groupStdProps = groupProps.filter((k) => !groupStructuralKeys.has(k) && !groupDescriptorSkips.has(k));

	$.Ani = class extends Array {
		constructor() {
			super();
			this._isAni = true;

			let args = [...arguments];

			let owner;

			if (
				typeof args[0] == 'object' &&
				(args[0]._isVisual || args[0]._isSprite || args[0]._isVisuals || args[0]._isGroup)
			) {
				owner = args[0];
				args = args.slice(1);
				this._addedToSpriteOrGroup = true;
			}
			owner ??= $.allSprites;
			this.owner = owner;

			let anis = owner.anis;

			if (typeof args[0] == 'string' && (args[0].length == 1 || !args[0].includes('.'))) {
				this.name = args[0];
				args = args.slice(1);
			} else if (typeof args[0] == 'string') {
				let m = args[0].match(/([^/_\s-]+)\.[a-z0-9]+$/i);
				this.name = m[1] || 'default';
			} else {
				this.name = 'default';
			}

			// loading promise
			if (args.length) {
				this.promise = new Promise((resolve) => {
					this._resolve = resolve;
				});
				$._loaders.push(this.promise);
			}

			this._frame = 0;
			this._cycles = 0;
			this.targetFrame = -1;
			this._scale = new Scale();
			this._scale._x = anis.scale.x;
			this._scale.y = anis.scale.y; // calculates average scale
			this._offset = { x: anis.offset.x, y: anis.offset.y };
			this.frameDelay = anis.frameDelay || 4;
			this.looping = anis.looping ?? true;
			this.frameChanged = false;
			this.endOnFirstFrame = anis.endOnFirstFrame ?? false;

			this._spriteSheetDemo = anis._spriteSheetDemo ?? false;
			this._onComplete = this._onChange = null;

			if (!args.length) return;

			// list of images can be added as a list of arguments or an array
			if (Array.isArray(args[0]) && typeof args[0][0] == 'string') {
				args = [...args[0]];
			}

			// image sequence format
			if (args.length == 2 && typeof args[0] == 'string' && typeof args[1] == 'string' && !args[1].includes('.')) {
				if (using_p5) {
					throw new Error(
						'p5.js v2 does not support preloading or lazy loading images. Convert the image sequence to a sprite sheet.'
					);
				}

				let file = args[0],
					extIndex = file.lastIndexOf('.'),
					digits = 0;

				// start from ext "."
				// work backwards to find where the numbers end
				for (let i = extIndex - 1; i >= 0; i--) {
					let c = file.charCodeAt(i);
					// if char is a digit
					if (c >= 48 && c <= 57) digits++;
					else break;
				}

				let ext = file.slice(extIndex),
					prefix = file.slice(0, extIndex - digits),
					first = parseInt(file.slice(extIndex - digits, extIndex), 10),
					last = parseInt(args[1], 10);

				for (let i = first; i <= last; i++) {
					file = prefix + $.nf(i, digits) + ext;
					this.push($.loadImage(file));
				}
			}

			// sprite sheet format
			else if (typeof args[1] != 'string') {
				let atlas,
					sheet = anis.spriteSheet;

				if (typeof args[0] == 'string' || args[0] instanceof Q5.Image) {
					sheet = args[0];
					args = args.slice(1);
				}

				if (typeof args[0] == 'number' || Array.isArray(args[0])) {
					atlas = { frames: args[0] };
					if (args[1]) atlas.frameSize = args[1];
				} else {
					atlas = args[0];
				}

				this.cutFrames = anis.cutFrames;

				const findFrames = () => {
					if (Array.isArray(atlas)) {
						if (typeof atlas[0] == 'object') {
							atlas = { frames: atlas };
						} else if (atlas.length == 4) {
							atlas = { pos: atlas.slice(0, 2), size: atlas.slice(2) };
						} else {
							atlas = { pos: atlas };
						}
					}

					let { row, col, frames, frameSize, frameDelay } = atlas;

					if (frameDelay) this.frameDelay = frameDelay;
					let framesAmt = frames?.length || frames || 1;
					frameSize ??= anis.frameSize;

					let w = atlas.w || atlas.width,
						h = atlas.h || atlas.height;

					if (frameSize) {
						if (typeof frameSize == 'string') {
							let dims = frameSize.toLowerCase().split('x');
							w = parseInt(dims[0]);
							h = parseInt(dims[1]);
						} else {
							w = frameSize[0];
							h = frameSize[1];
						}
					}

					if (!w || !h) {
						if (framesAmt) {
							w ??= sheet.width / framesAmt;
							h ??= sheet.height;
						} else {
							if (sheet.width < sheet.height) {
								w = h = sheet.width;
							} else {
								w = h = sheet.height;
							}
						}
					}

					let x = 0,
						y = 0;

					// add all the frames in the animation to the frames array
					if (!Array.isArray(frames)) {
						if (col) x = col * w;
						if (row) y = row * h;

						if (atlas.x) x = atlas.x;
						if (atlas.y) y = atlas.y;

						for (let i = 0; i < framesAmt; i++) {
							let f = { x, y, w, h };
							f.defaultWidth = w * $._defaultImageScale;
							f.defaultHeight = h * $._defaultImageScale;
							this.push(f);
							x += w;
							if (x >= sheet.width) {
								x = 0;
								y += h;
								if (y >= sheet.height) y = 0;
							}
						}
					} else {
						let sw = Math.round(sheet.width / w);
						for (let frame of frames) {
							let f;
							if (typeof frame == 'number') {
								y = Math.floor(frame / sw) * h;
								x = (frame % sw) * w;
								f = { x, y, w, h };
							} else {
								if (frame.length == 2) {
									x = frame[0] * w;
									y = frame[1] * h;
									f = { x, y, w, h };
								} else {
									f = {
										x: frame[0],
										y: frame[1],
										w: frame[2],
										h: frame[3]
									};
								}
							}
							f.defaultWidth = f.w * $._defaultImageScale;
							f.defaultHeight = f.h * $._defaultImageScale;
							this.push(f);
						}
					}

					if (this.cutFrames) {
						for (let i = 0; i < this.length; i++) {
							let f = this[i];
							// create a new image object for each frame
							this[i] = sheet.get(f.x, f.y, f.w, f.h);
						}
					}
				};

				if (sheet instanceof Q5.Image && sheet.width != 1 && sheet.height != 1) {
					if (!this.length) findFrames();
					this._resolve(this);
				} else {
					if (typeof sheet == 'string') {
						sheet = $.loadImage(sheet);
					}
					let promise = !using_p5 ? sheet.promise : sheet;
					promise.then((img) => {
						if (using_p5) this.spriteSheet = sheet = img;
						if (!this.length) findFrames();

						if (this._clones) {
							// propagate frame data to all clones
							for (let clone of this._clones) {
								for (let i = 0; i < this.length; i++) {
									clone.push(this[i]);
								}
							}
						}

						this._resolve(this);
					});
				}
				this.spriteSheet = sheet;
			} // end sprite sheet format

			// list of images
			else {
				for (let i = 0; i < args.length; i++) {
					if (args[i] instanceof Q5.Image) this.push(args[i]);
					else if (using_p5) {
						throw new Error(
							'p5.js v2 does not support preloading or lazy loading images. You need to use `await loadImage(url)`.'
						);
					} else this.push($.loadImage(args[i]));
				}
			}

			if (anis) anis[this.name] = this;
			owner.ani = this;

			if (this.name.length == 1) {
				tileDict[this.name] = this;
			}

			// play by default but a single frame ani doesn't need to play
			this.playing = this.length != 1 && anis.playing != false;

			if (this.length > 0 && !this.spriteSheet) {
				Promise.all(this.map((img) => img.promise)).then(() => this._resolve(this));
			}
		}

		// use a plain Array constructor for map/filter/etc.
		static get [Symbol.species]() {
			return Array;
		}

		get frame() {
			return this._frame;
		}
		set frame(val) {
			// Allow setting frame even if not loaded yet (will be clamped on load)
			if (this.length > 0 && (val < 0 || val >= this.length)) {
				throw new FriendlyError('Ani.frame', [val, this.length]);
			}
			this._frame = val;
			this._cycles = 0;
		}

		get offset() {
			return this._offset;
		}
		set offset(val) {
			this._offset.x = val[0] ?? val.x ?? val ?? 0;
			this._offset.y = val[1] ?? val.y ?? val ?? 0;
		}

		get scale() {
			return this._scale;
		}
		set scale(val) {
			let x = val.x ?? val[0] ?? val;
			let y = val.y ?? val[1] ?? val;
			this._scale._x = x;
			this._scale._y = y;
			this._scale._avg = (x + y) * 0.5;
		}

		clone() {
			let ani = new $.Ani();
			ani.spriteSheet = this.spriteSheet;

			// if frames are loaded, copy them immediately
			if (this.length) {
				for (let i = 0; i < this.length; i++) {
					ani.push(this[i]);
				}
			} else {
				// lazy clone: register with root parent to receive frames when loaded
				// Use the root parent's _clones array (in case this is already a clone)
				let root = this._clonesRoot || this;
				root._clones ??= [];
				root._clones.push(ani);
				ani._clonesRoot = root;
				ani.promise = root.promise;
			}

			ani.name = this.name;
			ani._offset.x = this._offset.x;
			ani._offset.y = this._offset.y;
			ani.frameDelay = this.frameDelay;
			ani.playing = this.playing;
			ani.looping = this.looping;
			ani.cutFrames = this.cutFrames;
			return ani;
		}

		play(frame) {
			this.playing = true;
			if (frame !== undefined && this._frame != frame) {
				this._frame = frame;
				this._cycles = 0;
			}
			this.targetFrame = -1;
			return new Promise((resolve) => {
				this._onComplete = () => {
					this._onComplete = null;
					resolve();
				};
			});
		}

		pause(frame) {
			this.playing = false;
			if (frame) this._frame = frame;
		}

		stop(frame) {
			this.playing = false;
			if (frame) this._frame = frame;
		}

		rewind() {
			this.looping = false;
			return this.goToFrame(0);
		}

		loop() {
			this.looping = true;
			this.playing = true;
		}

		noLoop() {
			this.looping = false;
		}

		nextFrame() {
			if (this._frame < this.length - 1) this._frame = this._frame + 1;
			else if (this.looping) this._frame = 0;

			this.targetFrame = -1;
			this.playing = false;
			this._cycles = 0;
		}

		previousFrame() {
			if (this._frame > 0) this._frame = this._frame - 1;
			else if (this.looping) this._frame = this.length - 1;

			this.targetFrame = -1;
			this.playing = false;
			this._cycles = 0;
		}

		goToFrame(toFrame) {
			if (toFrame < 0 || toFrame >= this.length) {
				return;
			}

			// targetFrame gets used by the update() method to decide what frame to
			// select next.  When it's not being used it gets set to -1.
			this.targetFrame = toFrame;
			this._cycles = 0;

			if (this.targetFrame !== this._frame) {
				this.playing = true;
			}
			return new Promise((resolve) => {
				this._onComplete = () => {
					this._onComplete = null;
					resolve();
				};
			});
		}

		get lastFrame() {
			return this.length - 1;
		}

		get frameImage() {
			let f = this._frame;
			let img = this[f];
			if (!img || img instanceof Q5.Image) return img;

			let { x, y, w, h } = img;
			return this.spriteSheet.get(this._offset.x, this._offset.y, w, h, x, y, w, h);
		}

		get w() {
			return this.width;
		}

		get width() {
			let frameInfo = this[this._frame];
			if (frameInfo instanceof Q5.Image) return frameInfo.width;
			return frameInfo?.w || 1;
		}
		get defaultWidth() {
			return this[this._frame]?.defaultWidth || 1;
		}

		get h() {
			return this.height;
		}

		get height() {
			let frameInfo = this[this._frame];
			if (frameInfo instanceof Q5.Image) return frameInfo.height;
			return frameInfo?.h || 1;
		}
		get defaultHeight() {
			return this[this._frame]?.defaultHeight || 1;
		}
	};

	$.Ani.props = [
		'frameDelay',
		'offset',
		'scale',
		'looping',
		'playing',
		'endOnFirstFrame',
		'cutFrames',
		'_spriteSheetDemo'
	];

	$.Anis = class {
		#_ = {};
		#owner;
		constructor(owner) {
			this.#owner = owner;

			const _this = this,
				props = $.Anis.props,
				vecProps = ['offset', 'scale'];

			for (let prop of props) {
				if (vecProps.includes(prop)) continue;
				Object.defineProperty(this, prop, {
					get() {
						let val = _this.#_[prop];
						if (val === undefined) {
							let parent = $.q5play.groups[_this.#owner.parent];
							if (parent) {
								val = parent.anis[prop];
							}
						}
						return val;
					},
					set(val) {
						_this.#_[prop] = val;

						// change the prop in all the sprites of this group
						for (let k in _this) {
							let x = _this[k];
							if (!(x instanceof $.Ani)) continue;
							x[prop] = val;
						}
					}
				});
			}

			for (let vecProp of vecProps) {
				this.#_[vecProp] = {
					_x: undefined,
					_y: undefined
				};
				for (let prop of ['x', 'y']) {
					Object.defineProperty(this.#_[vecProp], prop, {
						get() {
							let val = _this.#_[vecProp]['_' + prop];
							if (val === undefined) {
								let parent = $.q5play.groups[_this.#owner.parent];
								if (parent) {
									val = parent.anis.#_[vecProp][prop];
								}
							}
							return val;
						},
						set(val) {
							_this.#_[vecProp]['_' + prop] = val;

							for (let k in _this) {
								let x = _this[k];
								if (!(x instanceof $.Ani)) continue;
								x[vecProp][prop] = val;
							}
						}
					});
				}
			}
		}

		get width() {
			return this.w;
		}
		set width(val) {
			this.w = val;
		}
		get height() {
			return this.h;
		}
		set height(val) {
			this.h = val;
		}

		get offset() {
			return this.#_.offset;
		}
		set offset(val) {
			this.#_.offset.x = val.x ?? val[0] ?? val;
			this.#_.offset.y = val.y ?? val[1] ?? val;
		}
		get scale() {
			return this.#_.scale;
		}
		set scale(val) {
			this.#_.scale.x = val.x ?? val[0] ?? val;
			this.#_.scale.y = val.y ?? val[1] ?? val;
		}
	};

	$.Anis.props = [...$.Ani.props, 'frameSize', 'spriteSheet'];

	$.Visuals = class extends Array {
		constructor(...args) {
			super(...args);
			this._isVisuals = true;

			this._anis = null;
			this.ani = null;
			this._img = null;

			this.amount = 0;

			const _this = this;
			this.Visual = class extends $.Visual {
				constructor(x, y) {
					super(x, y);
					if (_this.ani) this.ani = _this.ani.clone();
					else this.img = _this._img;
					_this.push(this);
					_this.amount++;
					this._visuals = _this;
				}
			};
		}

		draw() {
			const len = this.length;
			for (let i = 0; i < len; i++) {
				const v = this[i];
				if (v.life > 0) {
					v.draw();
				}
			}
		}

		get anis() {
			if (!this._anis) {
				this._anis = new $.Anis(this);
			}
			return this._anis;
		}
		set anis(val) {
			this._anis = val;
		}

		get img() {
			return this._img;
		}
		set img(val) {
			if (typeof val == 'function') {
				this._img = val;
				return;
			}
			if (typeof val == 'string') {
				if (!val.includes('.')) {
					val = new $.EmojiImage(val, this.w || this.width || this.d || this.diameter);
				} else if (using_p5) {
					return $.Visual.prototype._setP5Img.call(this, val);
				} else val = $.loadImage(val);
			}
			this._img = $.Visual.prototype._extendImage(val);
		}

		get image() {
			return this._img;
		}
		set image(val) {
			this.img = val;
		}

		cull(top = 0, bottom, left, right, cb) {
			if (left === undefined) {
				let size = top;
				cb = bottom;
				top = bottom = left = right = size;
			}

			let cam = $.camera,
				cnv = $.canvas,
				cx = cam.x - cnv.hw / cam.zoom,
				cy = cam.y - cnv.hh / cam.zoom,
				minX = -left + cx,
				minY = -top + cy,
				maxX = $.canvas.w + right + cx,
				maxY = $.canvas.h + bottom + cy,
				skipped = 0,
				culled = 0;

			for (let i = 0; i < this.length; i++) {
				let v = this[i];

				if (v.life <= 0) {
					skipped++;
				} else if (v.x < minX || v.y < minY || v.x > maxX || v.y > maxY) {
					culled++;
					if (cb) cb(v, culled);
					else v.life = 0;
				}
			}

			if (skipped > 10000) {
				// if there are a lot of dead visuals, do a pass to remove them and prevent memory bloat
				let alive = [];
				for (let i = 0; i < this.length; i++) {
					if (this[i].life > 0) alive.push(this[i]);
				}
				this.length = 0;
				for (let i = 0; i < alive.length; i++) {
					this.push(alive[i]);
				}
				this.amount = alive.length;
			} else {
				this.amount -= culled;
			}

			return culled;
		}

		get tile() {
			return this._tile;
		}
		set tile(val) {
			this._tile = val;
			tileDict[val] = this;
		}

		addTiles(tiles, x, y, colWidth, rowHeight) {
			if (typeof tiles == 'string') {
				if (tiles[0] == '\n') tiles = tiles.slice(1);
				if (tiles.at(-1) == '\n') tiles = tiles.slice(0, -1);
				tiles = tiles.replaceAll('\t', '  ');
				tiles = tiles.split('\n');
			}

			let joinedTiles = new Map();
			let longestRow = 0;
			for (let row of tiles) longestRow = Math.max(longestRow, row.length);

			const getGroupSource = (group) => {
				for (let name in group._anis) {
					if (group._anis[name] instanceof $.Ani) return group._anis[name];
				}
				return group._img || group.ani;
			};

			const getTileSize = (tile) => {
				let source = tile._isAni ? tile : tile._isGroup ? getGroupSource(tile) : tile._img || tile.ani;
				if (typeof source == 'function') source = source(tile.length);
				return {
					width: tile.w || source?.defaultWidth || source?.w,
					height: tile.h || source?.defaultHeight || source?.h
				};
			};

			for (let row = 0; row < tiles.length; row++) {
				let runGroup = null;
				let runCells = [];

				const finishRun = () => {
					if (runGroup && runCells.length) {
						if (!joinedTiles.has(runGroup)) joinedTiles.set(runGroup, []);
						joinedTiles.get(runGroup).push({ row, cells: runCells });
					}
					runGroup = null;
					runCells = [];
				};

				for (let col = 0; col < tiles[row].length; col++) {
					let t = tiles[row][col],
						tile = tileDict[t];

					if (!tile) {
						finishRun();
						continue;
					}

					let size = getTileSize(tile);
					colWidth ??= size.width;
					rowHeight ??= size.height;

					if (x === undefined) {
						x ??= longestRow * colWidth * -0.5;
						y ??= (tiles.length - 1) * rowHeight * -0.5;
					}

					let tileX = x + col * colWidth;
					let tileY = y + row * rowHeight;
					let tileAni = tile._isAni ? tile : null;
					let tileGroup = tileAni ? (tileAni.owner?._isGroup ? tileAni.owner : null) : tile._isGroup ? tile : null;

					if (tileGroup?.joinTiles) {
						if (runGroup !== tileGroup) {
							finishRun();
							runGroup = tileGroup;
						}

						let source = tileAni || getGroupSource(tileGroup);
						if (typeof source == 'function') source = source(tileGroup.length);
						runCells.push({ col, source });
						continue;
					}

					finishRun();

					if (tileAni) {
						let ani = tileAni;
						if (ani.owner._isGroup) {
							let g = ani.owner,
								sprite = new g.Sprite(ani, tileX, tileY);
							this.push(sprite);
							continue;
						} else if (ani.owner._isVisuals) {
							let v = ani.owner,
								vis = new v.Visual(ani, tileX, tileY);
							this.push(vis);
							continue;
						}
						tile = ani.owner;
					}

					if (tile._isGroup) {
						let g = tile,
							sprite = new g.Sprite(tileX, tileY);
						if (this != g) this.push(sprite);
					} else if (tile._isVisuals) {
						let v = tile,
							vis = new v.Visual(tileX, tileY);
						if (this != v) this.push(vis);
					} else if (tile._isSprite) {
						let sprite = tile;
						sprite.pos = [tileX, tileY];
						this.push(sprite);
					} else {
						let vis = tile;
						vis.x = tileX;
						vis.y = tileY;
						this.push(vis);
					}
				}

				finishRun();
			}

			for (let [group, runs] of joinedTiles) {
				let verticalRuns = [];
				let previousRunsBySpan = new Map();
				for (let run of runs) {
					let startCol = run.cells[0].col,
						endCol = run.cells.at(-1).col,
						span = `${startCol}:${endCol}`,
						previousRun = previousRunsBySpan.get(span);

					if (previousRun && previousRun.endRow == run.row - 1) {
						previousRun.endRow = run.row;
						previousRun.cells.push(...run.cells.map((cell) => ({ ...cell, row: run.row })));
					} else {
						let mergedRun = {
							startCol,
							endCol,
							startRow: run.row,
							endRow: run.row,
							cells: run.cells.map((cell) => ({ ...cell, row: run.row }))
						};
						verticalRuns.push(mergedRun);
						previousRunsBySpan.set(span, mergedRun);
					}
				}

				let maxTextureDimension = Q5.device?.limits?.maxTextureDimension2D || 4096;
				let bakedPixelDensity = $.pixelDensity();
				if (
					Math.ceil(colWidth * bakedPixelDensity) > maxTextureDimension ||
					Math.ceil(rowHeight * bakedPixelDensity) > maxTextureDimension
				) {
					for (let run of verticalRuns) {
						for (let cell of run.cells) {
							let spriteX = x + cell.col * colWidth,
								spriteY = y + cell.row * rowHeight,
								sprite = cell.source
									? new group.Sprite(cell.source, spriteX, spriteY, colWidth, rowHeight)
									: new group.Sprite(spriteX, spriteY, colWidth, rowHeight);
							if (this != group) this.push(sprite);
						}
					}
					continue;
				}

				let maxColsPerTexture = Math.max(1, Math.floor(maxTextureDimension / (colWidth * bakedPixelDensity))),
					maxRowsPerTexture = Math.max(1, Math.floor(maxTextureDimension / (rowHeight * bakedPixelDensity))),
					runsByTextureRegion = new Map();

				for (let run of verticalRuns) {
					let cellsByRegion = new Map();
					for (let cell of run.cells) {
						let rowIndex = Math.floor(cell.row / maxRowsPerTexture),
							colIndex = Math.floor(cell.col / maxColsPerTexture),
							regionKey = `${rowIndex}:${colIndex}`,
							region = cellsByRegion.get(regionKey);

						if (!region) cellsByRegion.set(regionKey, (region = { rowIndex, colIndex, cells: [] }));
						region.cells.push(cell);
					}

					for (let [regionKey, region] of cellsByRegion) {
						let regionRuns = runsByTextureRegion.get(regionKey);
						if (!regionRuns) runsByTextureRegion.set(regionKey, (regionRuns = []));

						regionRuns.push({
							startCol: Math.max(run.startCol, region.colIndex * maxColsPerTexture),
							endCol: Math.min(run.endCol, (region.colIndex + 1) * maxColsPerTexture - 1),
							startRow: Math.max(run.startRow, region.rowIndex * maxRowsPerTexture),
							endRow: Math.min(run.endRow, (region.rowIndex + 1) * maxRowsPerTexture - 1),
							cells: region.cells
						});
					}
				}

				let maxColliders = Math.max(1, $.Sprite.maxColliders);
				for (let regionRuns of runsByTextureRegion.values()) {
					for (let start = 0; start < regionRuns.length; start += maxColliders) {
						let chunk = regionRuns.slice(start, start + maxColliders);
						let minCol = Infinity,
							maxCol = -Infinity,
							minRow = Infinity,
							maxRow = -Infinity,
							cells = [];

						for (let run of chunk) {
							minRow = Math.min(minRow, run.startRow);
							maxRow = Math.max(maxRow, run.endRow);
							for (let cell of run.cells) {
								minCol = Math.min(minCol, cell.col);
								maxCol = Math.max(maxCol, cell.col);
								cells.push(cell);
							}
						}

						let width = (maxCol - minCol + 1) * colWidth,
							height = (maxRow - minRow + 1) * rowHeight,
							spriteX = x + ((minCol + maxCol) * colWidth) / 2,
							spriteY = y + ((minRow + maxRow) * rowHeight) / 2,
							sprite = new group.Sprite(spriteX, spriteY, width, height);

						for (let shape of [...sprite._shapes]) shape.delete();

						let addShape = (group.withSensor ? sprite.addSensor : sprite.addCollider).bind(sprite);
						for (let run of chunk) {
							if (!sprite._physicsEnabled) break;
							let runWidth = (run.endCol - run.startCol + 1) * colWidth,
								runHeight = (run.endRow - run.startRow + 1) * rowHeight,
								runX = ((run.startCol + run.endCol) * colWidth) / 2,
								runY = ((run.startRow + run.endRow) * rowHeight) / 2;
							addShape(
								runX - ((minCol + maxCol) * colWidth) / 2,
								runY - ((minRow + maxRow) * rowHeight) / 2,
								runWidth,
								runHeight
							);
						}

						let frameCount = 1;
						let animation;
						for (let cell of cells) {
							if (cell.source?._isAni && cell.source.length > frameCount) {
								frameCount = cell.source.length;
								animation ??= cell.source;
							}
						}

						let bakedFrames = [];
						for (let frame = 0; frame < frameCount; frame++) {
							let image = $.createImage(width, height, {
								pixelDensity: bakedPixelDensity,
								defaultImageScale: 1 / bakedPixelDensity
							});
							for (let cell of cells) {
								let source = cell.source;
								if (!source) continue;

								let tileImage = source;
								let sourceX = 0,
									sourceY = 0,
									sourceWidth,
									sourceHeight;
								if (source._isAni) {
									if (!source.length) continue;
									let frameInfo = source[frame % source.length];
									if (frameInfo instanceof Q5.Image) {
										tileImage = frameInfo;
									} else {
										tileImage = source.spriteSheet;
										let pixelDensity = tileImage?._pixelDensity || 1;
										sourceX = frameInfo.x * pixelDensity;
										sourceY = frameInfo.y * pixelDensity;
										sourceWidth = frameInfo.w * pixelDensity;
										sourceHeight = frameInfo.h * pixelDensity;
									}
								}

								if (!tileImage?.canvas) continue;
								let sourceCanvas = tileImage.canvas;
								sourceWidth ??= sourceCanvas.width;
								sourceHeight ??= sourceCanvas.height;
								image.ctx.drawImage(
									sourceCanvas,
									sourceX,
									sourceY,
									sourceWidth,
									sourceHeight,
									(cell.col - minCol) * colWidth,
									(cell.row - minRow) * rowHeight,
									colWidth,
									rowHeight
								);
							}
							bakedFrames.push(image);
						}

						if (frameCount > 1) {
							let bakedAni = new $.Ani(sprite, 'merged');
							bakedAni.push(...bakedFrames);
							bakedAni.frameDelay = animation.frameDelay;
							bakedAni.looping = animation.looping;
							bakedAni.playing = animation.playing;
							bakedAni.scale = 1;
							bakedAni.offset = { x: 0, y: 0 };
							sprite._img = null;
							sprite.ani = bakedAni;
						} else {
							sprite.ani = null;
							sprite.img = bakedFrames[0];
						}

						if (this != group) this.push(sprite);
					}
				}
			}
		}
	};

	$.Group = class extends $.Visuals {
		constructor(...args) {
			let parent;
			if (args[0] instanceof $.Group) {
				parent = args[0];
				args = args.slice(1);
			}
			super(...args);

			if (typeof args[0] == 'number') return;
			for (let s of this) {
				if (!(s instanceof $.Sprite)) {
					throw new Error('A group can only contain sprites');
				}
			}

			delete this._isVisuals;
			this._isGroup = true;

			if ($.q5play.groupsCreated < 999) {
				this.idNum = $.q5play.groupsCreated;
			} else {
				// find the first empty slot in the groups array
				for (let i = 1; i < $.q5play.groups.length; i++) {
					if (!$.q5play.groups[i]?.deleted) {
						this.idNum = i;
						break;
					}
				}
				if (!this.idNum) {
					warn('ERROR: Surpassed the limit of 999 groups in memory. Delete groups to recycle group ids.');
					// if there are no empty slots, try to prevent a crash by
					// finding the first slot that has a group with no sprites in it
					for (let i = 1; i < $.q5play.groups.length; i++) {
						if (!$.q5play.groups[i]?.length) {
							this.idNum = i;
							break;
						}
					}
					this.idNum ??= 1;
				}
			}

			this._uid = this.idNum;
			$.q5play.groups[this._uid] = this;
			$.q5play.groupsCreated++;

			// if the allSprites group doesn't exist yet,
			// this group must be the allSprites group!
			if (!$.allSprites) {
				this._isAllSpritesGroup = true;
				this._topLayer = 0;
			}

			this.subgroups = [];

			if (parent instanceof $.Group) {
				parent.subgroups.push(this);
				let p = parent;
				do {
					p = $.q5play.groups[p.parent];
					p.subgroups.push(this);
				} while (!p._isAllSpritesGroup);
				this.parent = parent._uid;
			} else if (!this._isAllSpritesGroup) {
				$.allSprites.subgroups.push(this);
				this.parent = 0;
			}

			this._relation = {};
			this._collisions = {};
			this._overlappers = {};

			let _this = this;

			this.Sprite = class extends $.Sprite {
				constructor() {
					super(_this, ...arguments);
				}

				static withSensor() {
					return new $.Sprite(null, _this, ...arguments);
				}
			};

			this.Group = class extends $.Group {
				constructor() {
					super(_this, ...arguments);
				}
			};

			for (let prop of groupStdProps) {
				Object.defineProperty(this, prop, {
					get() {
						let val = _this['_' + prop];
						if (val === undefined && !_this._isAllSpritesGroup) {
							let parent = $.q5play.groups[_this.parent];
							if (parent) {
								val = parent[prop];
							}
						}
						return val;
					},
					set(val) {
						_this['_' + prop] = val;

						// propagate the change to all of this group's subgroups
						for (let g of _this.subgroups) {
							g['_' + prop] = val;
						}

						// change the prop in all the sprites in this group
						for (let i = 0; i < _this.length; i++) {
							let s = _this[i];
							let v = val;
							if (typeof val == 'function') v = val(i);
							s[prop] = v;
						}
					}
				});
			}

			let vecProps = ['scale', 'vel'];

			for (let vecProp of vecProps) {
				vecProp = '_' + vecProp;
				if (vecProp != 'vel') this[vecProp] = {};
				else this[vecProp] = $.createVector.call($, 0, 0);
				this[vecProp]._x = undefined;
				this[vecProp]._y = undefined;
				for (let prop of ['x', 'y']) {
					Object.defineProperty(this[vecProp], prop, {
						get() {
							let val = _this[vecProp]['_' + prop];
							let i = _this.length - 1;
							if (val === undefined && !_this._isAllSpritesGroup) {
								let parent = $.q5play.groups[_this.parent];
								if (parent) {
									val = parent[vecProp][prop];
									i = parent.length - 1;
								}
							}
							return val;
						},
						set(val) {
							_this[vecProp]['_' + prop] = val;

							// change the prop in all the sprite of this group
							for (let i = 0; i < _this.length; i++) {
								let s = _this[i];
								let v = val;
								if (typeof val == 'function') v = val(i);
								s[vecProp][prop] = v;
							}
						}
					});
				}
			}

			if (this._isAllSpritesGroup) {
				this.autoCull = true;
				this.autoDraw = true;
				this.autoUpdate = true;
				this.autoMesh = false;
				this.withSensor = false;

				this._scale._x = 1;
				this._scale._y = 1;

				this._vel._x = 0;
				this._vel._y = 0;

				this.anis.scale._x = 1;
				this.anis.scale._y = 1;
				this.anis.offset._x = 0;
				this.anis.offset._y = 0;
			}

			this.add = this.push;

			this.contains = this.includes;
		}

		get scale() {
			return this._scale;
		}
		set scale(val) {
			if (typeof val == 'function') {
				this._scale = val;
			} else {
				this._scale._x = val.x ?? val[0] ?? val;
				this._scale._y = val.y ?? val[1] ?? val;
			}

			for (let g of this.subgroups) {
				g.scale = val;
			}
			for (let i = 0; i < this.length; i++) {
				let s = this[i];
				let v = val;
				if (typeof val == 'function') v = val(i);
				s.scale = v;
			}
		}

		get amount() {
			return this.length;
		}
		set amount(val) {
			let diff = val - this.length;
			let shouldAdd = diff > 0;
			diff = Math.abs(diff);

			for (let i = 0; i < diff; i++) {
				if (shouldAdd) new this.Sprite();
				else this[0]?.delete();
			}
		}

		get diameter() {
			return this.d;
		}
		set diameter(val) {
			this.d = val;
		}

		get width() {
			return this.w;
		}
		set width(val) {
			this.w = val;
		}

		get height() {
			return this.h;
		}
		set height(val) {
			this.h = val;
		}

		get velocity() {
			return this.vel;
		}
		set velocity(val) {
			this.vel = val;
		}

		_resetCentroid() {
			let x = 0;
			let y = 0;
			for (let s of this) {
				x += s.x;
				y += s.y;
			}
			this.centroid = { x: x / this.length, y: y / this.length };
			return this.centroid;
		}

		_resetDistancesFromCentroid() {
			for (let s of this) {
				s.distCentroid = {
					x: s.x - this.centroid.x,
					y: s.y - this.centroid.y
				};
			}
		}

		_validateCollideParams(target, cb) {
			if (cb && typeof cb != 'function') {
				throw new FriendlyError('Group.collide', 1, [cb]);
			}
			if (!target) {
				throw new FriendlyError('Group.collide', 2);
			}
			if (!target._isGroup && !target._isSprite) {
				throw new FriendlyError('Group.collide', 0, [target]);
			}
		}

		_setContactCB(target, cb, contactType, eventType) {
			if (target._isSprite) {
				let reversedCB = function (a, b, v) {
					return cb.call(b, b, a, v);
				};
				target._setContactCB(this, reversedCB, contactType, eventType);
				return;
			}

			let type;
			if (contactType == 0) type = eventTypes._collisions[eventType];
			else type = eventTypes._overlappers[eventType];

			let ledger = $.q5play[type];

			let l = (ledger[this._uid] ??= {});

			if (l[target._uid] == cb) return;
			l[target._uid] = cb;
			for (let s of this) {
				let c2 = (ledger[s._uid] ??= {});
				c2[target._uid] = cb;
			}

			if (this._uid == target._uid) return;

			l = ledger[target._uid];
			if (!l || !l[this._uid]) return;
			if (this._uid != target._uid) delete l[this._uid];
			for (let s of target) {
				l = ledger[s._uid];
				if (!l || !l[this._uid]) continue;
				delete l[this._uid];
				if (Object.keys(l).length == 0) {
					delete ledger[s._uid];
				}
			}
			if (Object.keys(l).length == 0) {
				delete ledger[target._uid];
			}
		}

		_ensureContactRelationship(target, r) {
			if (this._relation[target._uid] !== r && this._uid != target._uid) {
				this._relation[target._uid] = r;
				for (let s of this) {
					s._relation[target._uid] = r;
					target._relation[s._uid] = r;
				}
			}
			if (target._relation[this._uid] !== r) {
				target._relation[this._uid] = r;
				if (target._isGroup) {
					for (let s of target) {
						s._relation[this._uid] = r;
						this._relation[s._uid] = r;
						for (let s2 of this) {
							s._relation[s2._uid] = r;
							s2._relation[s._uid] = r;
						}
					}
				}
			}

			if (r) return;

			if (!this._arePreSolveEventsEnabled) {
				for (let s of this) {
					if (!s._arePreSolveEventsEnabled) {
						for (let collider of s.colliders) {
							collider._enablePreSolveEvents();
						}
						s._arePreSolveEventsEnabled = true;
					}
				}
				this._arePreSolveEventsEnabled = true;
			}
			if (target._isGroup) {
				for (let s of target) {
					if (!s._arePreSolveEventsEnabled) {
						for (let collider of s.colliders) {
							collider._enablePreSolveEvents();
						}
						s._arePreSolveEventsEnabled = true;
					}
				}
				target._arePreSolveEventsEnabled = true;
			} else if (!target._arePreSolveEventsEnabled) {
				for (let collider of target.colliders) {
					collider._enablePreSolveEvents();
				}
				target._arePreSolveEventsEnabled = true;
			}
		}

		_ensureCollide(target) {
			this._ensureContactRelationship(target, 0);

			if (!this._areContactEventsEnabled) {
				for (let s of this) {
					for (let collider of s.colliders) {
						collider._enableContactEvents();
					}
				}
				this._areContactEventsEnabled = true;
			}
			if (!target._areContactEventsEnabled) {
				if (target._isGroup) {
					for (let s of target) {
						for (let collider of s.colliders) {
							collider._enableContactEvents();
						}
					}
				} else {
					for (let collider of target.colliders) {
						collider._enableContactEvents();
					}
				}
				target._areContactEventsEnabled = true;
			}
		}

		collide(target, callback) {
			return this.collides(target, callback);
		}

		collides(target, callback) {
			this._validateCollideParams(target, callback);
			this._ensureCollide(target);
			if (callback) this._setContactCB(target, callback, 0, 0);
			return this._collisions[target._uid] == 1 || this._collisions[target._uid] <= -3;
		}

		colliding(target, callback) {
			this._validateCollideParams(target, callback);
			this._ensureCollide(target);
			if (callback) this._setContactCB(target, callback, 0, 1);
			let val = this._collisions[target._uid];
			if (val <= -3) return 1;
			return val > 0 ? val : 0;
		}

		collided(target, callback) {
			this._validateCollideParams(target, callback);
			this._ensureCollide(target);
			if (callback) this._setContactCB(target, callback, 0, 2);
			return this._collisions[target._uid] <= -1;
		}

		_validateOverlapParams(target, cb) {
			if (cb && typeof cb != 'function') {
				throw new FriendlyError('Group.overlap', 1, [cb]);
			}
			if (!target) {
				throw new FriendlyError('Group.overlap', 2);
			}
			if (!target._isGroup && !target._isSprite) {
				throw new FriendlyError('Group.overlap', 0, [target]);
			}
		}

		pass(target) {
			this._ensureContactRelationship(target, 1);
		}

		passes(target) {
			this._ensureContactRelationship(target, 1);
		}

		_ensureOverlap(target) {
			this._ensureContactRelationship(target, 2);

			if (!this._hasSensors) {
				for (let s of this) {
					if (!s._hasSensors) s.addDefaultSensors();
				}
				this._hasSensors = true;
			}
			if (!target._hasSensors) {
				if (target._isSprite) {
					target.addDefaultSensors();
				} else {
					for (let s of target) {
						if (!s._hasSensors) s.addDefaultSensors();
					}
					target._hasSensors = true;
				}
			}
		}

		overlap(target, callback) {
			return this.overlaps(target, callback);
		}

		overlaps(target, callback) {
			this._validateOverlapParams(target, callback);
			this._ensureOverlap(target);
			if (callback) this._setContactCB(target, callback, 1, 0);
			return this._overlappers[target._uid] == 1 || this._overlappers[target._uid] <= -3;
		}

		overlapping(target, callback) {
			this._validateOverlapParams(target, callback);
			this._ensureOverlap(target);
			if (callback) this._setContactCB(target, callback, 1, 1);
			let val = this._overlappers[target._uid];
			if (val <= -3) return 1;
			return val > 0 ? val : 0;
		}

		overlapped(target, callback) {
			this._validateOverlapParams(target, callback);
			this._ensureOverlap(target);
			if (callback) this._setContactCB(target, callback, 1, 2);
			return this._overlappers[target._uid] <= -1;
		}

		applyForce() {
			for (let s of this) {
				s.applyForce(...arguments);
			}
		}

		applyForceScaled() {
			for (let s of this) {
				s.applyForceScaled(...arguments);
			}
		}

		attractTo() {
			for (let s of this) {
				s.attractTo(...arguments);
			}
		}

		repelFrom() {
			for (let s of this) {
				s.repelFrom(...arguments);
			}
		}

		applyTorque() {
			for (let s of this) {
				s.applyTorque(...arguments);
			}
		}

		applyWind(strength, angle, drag = 0, lift = 0) {
			const f64 = getScratchF64();
			f64[scratchIndex] = strength * $.cos(angle);
			f64[scratchIndex + 1] = strength * $.sin(angle);
			f64[scratchIndex + 2] = drag;
			f64[scratchIndex + 3] = lift;
			for (let s of this) {
				for (let shape of s._shapes) {
					b2Shape_ApplyWindFrom(shape.id, scratchPtr, true);
				}
			}
		}

		applyBuoyancy(fluidPosition, fluidNormal, fluidVelocity, angularDrag, linearDrag, density) {
			for (let s of this) {
				s.applyBuoyancy(fluidPosition, fluidNormal, fluidVelocity, angularDrag, linearDrag, density);
			}
		}

		_resetCentroid() {
			let x = 0;
			let y = 0;
			for (let s of this) {
				x += s.x;
				y += s.y;
			}
			this._customCentroid = false;
			this._centroid = { x: x / this.length, y: y / this.length };
			return this._centroid;
		}

		_resetDistancesFromCentroid() {
			for (let s of this) {
				s.distCentroid = {
					x: s.x - this.centroid.x,
					y: s.y - this.centroid.y
				};
			}
		}

		moveTowards(x, y, tracking) {
			if (x === undefined) return;

			if (typeof x != 'number') {
				let pos = x;
				if (pos == $.mouse && !$.mouse.isActive) return;
				tracking = y;
				y = pos.y;
				x = pos.x;
			}
			tracking ??= 0.1;

			this._resetCentroid();

			for (let s of this) {
				if (s.distCentroid === undefined) {
					this._resetDistancesFromCentroid();
				}
				s.moveTowards(s.distCentroid.x + x, s.distCentroid.y + y, tracking);
			}
		}

		rotateTowards() {
			for (let s of this) {
				s.rotateTowards(...arguments);
			}
		}

		rotateTo(angle, speed) {
			const thenables = [];
			for (let s of this) {
				thenables.push(s.rotateTo(...arguments));
			}

			if ($._py) {
				return new Promise((resolve) => {
					let pending = thenables.length;
					if (!pending) return resolve(true);
					let allReached = true;
					for (let t of thenables) {
						t.then((reached) => {
							if (!reached) allReached = false;
							if (--pending === 0) resolve(allReached);
						});
					}
				});
			}

			return {
				then: (onFulfilled) => {
					let pending = thenables.length;
					if (!pending) return onFulfilled(true);
					let allReached = true;
					for (let t of thenables) {
						t.then((reached) => {
							if (!reached) allReached = false;
							if (--pending === 0) onFulfilled(allReached);
						});
					}
				}
			};
		}

		rotate(angle, speed) {
			const thenables = [];
			for (let s of this) {
				thenables.push(s.rotate(...arguments));
			}

			if ($._py) {
				return new Promise((resolve) => {
					let pending = thenables.length;
					if (!pending) return resolve(true);
					let allReached = true;
					for (let t of thenables) {
						t.then((reached) => {
							if (!reached) allReached = false;
							if (--pending === 0) resolve(allReached);
						});
					}
				});
			}

			return {
				then: (onFulfilled) => {
					let pending = thenables.length;
					if (!pending) return onFulfilled(true);
					let allReached = true;
					for (let t of thenables) {
						t.then((reached) => {
							if (!reached) allReached = false;
							if (--pending === 0) onFulfilled(allReached);
						});
					}
				}
			};
		}

		rotateMinTo(angle, speed) {
			const thenables = [];
			for (let s of this) {
				thenables.push(s.rotateMinTo(...arguments));
			}

			if ($._py) {
				return new Promise((resolve) => {
					let pending = thenables.length;
					if (!pending) return resolve(true);
					let allReached = true;
					for (let t of thenables) {
						t.then((reached) => {
							if (!reached) allReached = false;
							if (--pending === 0) resolve(allReached);
						});
					}
				});
			}

			return {
				then: (onFulfilled) => {
					let pending = thenables.length;
					if (!pending) return onFulfilled(true);
					let allReached = true;
					for (let t of thenables) {
						t.then((reached) => {
							if (!reached) allReached = false;
							if (--pending === 0) onFulfilled(allReached);
						});
					}
				}
			};
		}

		get centroid() {
			if (this._customCentroid) return this._centroid;
			return this._resetCentroid();
		}

		set centroid(val) {
			if (!val) {
				this._customCentroid = false;
				return;
			}
			if (Array.isArray(val)) {
				this._centroid = { x: val[0], y: val[1] };
			} else if (typeof val == 'object') {
				this._centroid = val;
			}
			this._customCentroid = true;
		}

		get orbitSpeed() {
			return this._orbitSpeed ?? 0;
		}

		set orbitSpeed(val) {
			this._endOrbitBy(false);
			this._orbitSpeed = val;
			if (val === 0) this._orbitStop(this._orbitSpin);
		}

		get orbitSpin() {
			return this._orbitSpin ?? false;
		}

		set orbitSpin(val) {
			this._orbitSpin = !!val;
			if (!this._orbitSpin) {
				for (let sp of this) sp.rotationSpeed = 0;
			}
		}

		_endOrbitBy(completed) {
			const s = this._orbitState;
			if (!s) return;
			this._orbitState = null;
			if (s.resolve) {
				s.resolve(completed);
				s.resolve = null;
			}
		}

		_orbitStop(spin = false) {
			for (let sp of this) {
				sp.vel.x = 0;
				sp.vel.y = 0;
				if (spin) sp.rotationSpeed = 0;
			}
		}

		_orbitVel(speed = 0, spin = false) {
			if (!this.length) return;
			const ctr = this.centroid;
			const cx = ctr.x;
			const cy = ctr.y;
			let cvx = 0,
				cvy = 0;
			if (this._customCentroid && this._centroid?._isSprite) {
				cvx = this._centroid.vel.x;
				cvy = this._centroid.vel.y;
			}

			const dt = $.world._timeStep || 1 / 60;
			const a = speed * 60 * dt;
			const cosM1 = $.cos(a) - 1;
			const sin = $.sin(a);
			const k = 1 / (dt * meterSize);

			for (let sp of this) {
				const dx = sp.x - cx;
				const dy = sp.y - cy;
				sp.vel.x = (cosM1 * dx - sin * dy) * k + cvx;
				sp.vel.y = (sin * dx + cosM1 * dy) * k + cvy;
				sp.rotationSpeed = spin ? speed : 0;
			}
		}

		_orbitNext() {
			const s = this._orbitState;
			if (!s) return;
			if (s.left <= 0 || !this.length) {
				this._orbitStop(s.spin);
				this._endOrbitBy(true);
				return;
			}
			const dt = $.world._timeStep || 1 / 60;
			const step = Math.min(s.left, Math.abs(s.speed) * 60 * dt);
			s.left -= step;
			this._orbitVel((step * s.dir) / (60 * dt), s.spin);
		}

		orbit(angle, speed = 1, spin = false) {
			this._endOrbitBy(false);
			this._orbitStop(this._orbitSpin);
			this._orbitSpeed = 0;

			if (!angle || !this.length || !speed) {
				this._orbitStop(spin);
				const reached = !angle || !this.length;
				if ($._py) return Promise.resolve(reached);
				return { then: (onFulfilled) => onFulfilled(reached) };
			}

			const state = {
				left: Math.abs(angle),
				dir: Math.sign(angle),
				speed: Math.abs(speed),
				spin: !!spin
			};
			this._orbitState = state;
			this._orbitNext();

			if ($._py) return new Promise((resolve) => (state.resolve = resolve));

			return {
				then: (onFulfilled) => {
					state.resolve = onFulfilled;
				}
			};
		}

		applyOrbit(rate = 1, maxForce = 20) {
			if (!this.length || !(maxForce > 0)) return;
			const orbitStep = this._getOrbitStep();
			if (!orbitStep) return;

			for (let s of this) {
				s._applyOrbit(orbitStep, rate, maxForce);
			}
		}

		_getOrbitStep() {
			if (this._orbitStep?.stepId === $.frameCount) return this._orbitStep;

			const dt = $.world._timeStep;
			const ctr = this.centroid;
			const isSpriteCentroid = this._customCentroid && this._centroid?._isSprite;
			const S = $.world.subSteps;

			return (this._orbitStep = {
				stepId: $.frameCount,
				cx: ctr.x,
				cy: ctr.y,
				cvx: isSpriteCentroid ? this._centroid.vel.x : 0,
				cvy: isSpriteCentroid ? this._centroid.vel.y : 0,
				k: 1 / (dt * meterSize),
				gain: (2 * S) / (S + 1) / dt,
				dt
			});
		}

		transformTowards(x, y, rotation, tracking = 0.1) {
			if (x === undefined) return;

			if (typeof x != 'number') {
				let pos = x;
				if (pos == $.mouse && !$.mouse.isActive) return;
				tracking = rotation ?? tracking;
				rotation = y;
				y = pos.y;
				x = pos.x;
			}

			this._resetCentroid();

			for (let s of this) {
				if (s.distCentroid === undefined) {
					this._resetDistancesFromCentroid();
				}
				s.transformTowards(s.distCentroid.x + x, s.distCentroid.y + y, rotation, tracking);
			}
		}

		moveTo(x, y, speed) {
			if (x === undefined && (y === undefined || y === null)) return;

			let nullX = x === null || x === undefined;
			let nullY = y === null || y === undefined;

			if (!nullX && typeof x != 'number') {
				let pos = x;
				if (pos == $.mouse && !$.mouse.isActive) return;
				speed = y;
				y = pos.y;
				x = pos.x;
				nullX = nullY = false;
			}

			this._resetCentroid();
			this._resetDistancesFromCentroid();

			const thenables = [];
			for (let s of this) {
				const tx = nullX ? null : s.distCentroid.x + x;
				const ty = nullY ? null : s.distCentroid.y + y;
				thenables.push(s.moveTo(tx, ty, speed));
			}

			if ($._py) {
				return new Promise((resolve) => {
					let pending = thenables.length;
					if (!pending) return resolve(true);
					let allReached = true;
					for (let t of thenables) {
						t.then((reached) => {
							if (!reached) allReached = false;
							if (--pending === 0) resolve(allReached);
						});
					}
				});
			}

			return {
				then: (onFulfilled) => {
					let pending = thenables.length;
					if (!pending) return onFulfilled(true);
					let allReached = true;
					for (let t of thenables) {
						t.then((reached) => {
							if (!reached) allReached = false;
							if (--pending === 0) onFulfilled(allReached);
						});
					}
				}
			};
		}

		toString() {
			return 'g' + this.idNum;
		}

		cull(top = 0, bottom, left, right, cb) {
			if (left === undefined) {
				let size = top;
				cb = bottom;
				top = bottom = left = right = size;
			}
			if (cb && typeof cb != 'function') {
				throw new TypeError('The callback to group.cull must be a function');
			}

			let cx = $.camera.x - $.canvas.hw / $.camera.zoom,
				cy = $.camera.y - $.canvas.hh / $.camera.zoom,
				minX = -left + cx,
				minY = -top + cy,
				maxX = $.canvas.w + right + cx,
				maxY = $.canvas.h + bottom + cy,
				culled = 0;

			for (let i = 0; i < this.length; i++) {
				let s = this[i];
				if (s._hasChain) continue;

				if (s._posX < minX || s._posY < minY || s._posX > maxX || s._posY > maxY) {
					culled++;
					if (cb) cb(s, culled);
					else s.delete();
					if (s._deleted) i--;
				}
			}

			if (this._isAllSpritesGroup) this.autoCull = null;

			return culled;
		}

		push(...sprites) {
			this.splice(this.length, 0, ...sprites);
			return this.length;
		}

		splice(start, removalCount, ...sprites) {
			if (this.deleted) {
				warn(
					'Edited group' +
						this._uid +
						" that was deleted. Use `group.deleteAll()` to remove all of a group's sprites without deleting the group itself. Restoring the group to q5play's memory."
				);
				$.q5play.groups[this._uid] = this;
				this.deleted = false;
			}

			// filter out non-sprites and log a warning
			sprites = sprites.filter((s) => {
				if (!(s instanceof $.Sprite)) {
					warn('Only sprites can be added to a group, skipping:', s);
					return false;
				}
				if (s.deleted) {
					warn("Can't add a deleted sprite to a group, skipping:", s);
					return false;
				}
				return true;
			});

			let removed = this._splice(start, removalCount, ...sprites);

			// removals
			if (removalCount) {
				for (let s of removed) {
					if (s == undefined) continue;
					for (let g of this.subgroups) {
						// recursive removal
						let i = g.indexOf(s);
						if (i >= 0) g.splice(i, 1);
					}
					s.groups = s.groups.filter((g) => g._uid != this._uid);
				}

				// Only check contacts of removed sprites to find which group contacts need updating
				// This is much faster than checking all sprites for all contacts
				let a = this;
				for (let eventType in eventTypes) {
					let contactsToCheck = new Set();

					// Collect unique contacts from removed sprites
					for (let s of removed) {
						if (!s) continue;
						for (let b_uid in s[eventType]) {
							if (s[eventType][b_uid] > 0) {
								contactsToCheck.add(b_uid);
							}
						}
					}

					// Only check if group is still in contact with entities that removed sprites were touching
					for (let b_uid of contactsToCheck) {
						if (!a[eventType][b_uid] || a[eventType][b_uid] == 0) continue;

						// Check if any remaining sprite is still in contact
						let stillInContact = false;
						for (let s of a) {
							if (s[eventType][b_uid] > 0) {
								stillInContact = true;
								break;
							}
						}

						if (!stillInContact) {
							let b;
							if (b_uid >= 1000) b = $.q5play.sprites[b_uid];
							else b = $.q5play.groups[b_uid];
							if (b) {
								a[eventType][b_uid] = -2;
								b[eventType][a._uid] = -2;
							}
						}
					}
				}
			}

			// addition
			if (sprites.length > 0) {
				let b, rel, contactTypes, ledger, lg, ls;
				for (let s of sprites) {
					for (let tuid in this._relation) {
						rel = this._relation[tuid];

						if (rel == 2 && !s._hasSensors) {
							s.addDefaultSensors();
						}
						if (tuid >= 1000) b = $.q5play.sprites[tuid];
						else b = $.q5play.groups[tuid];

						if (!b || b.deleted) continue;

						if (rel == 0) b._ensureCollide(s);
						else if (rel == 1)
							b._ensureContactRelationship(s, 1); // passes
						else if (rel == 2) b._ensureOverlap(s);
					}
					for (let event in eventTypes) {
						contactTypes = eventTypes[event];
						for (let contactType of contactTypes) {
							ledger = $.q5play[contactType];
							lg = ledger[this._uid];
							if (!lg) continue;

							ls = ledger[s._uid] ??= {};
							for (let b_uid in lg) {
								ls[b_uid] = lg[b_uid];
							}
						}
					}
				}
			}

			// add recursively to parent groups, excluding allSprites (id is 0)
			if (this.parent && sprites.length) {
				let g = $.q5play.groups[this.parent];
				// only add sprites that are not already in the group
				let uniqueSprites = sprites.filter((s) => !g.includes(s));
				if (uniqueSprites.length) g.splice(g.length, 0, ...uniqueSprites);
			}

			for (let s of sprites) {
				// only add this group to the sprite's group list if not already present
				if (!s.groups.some((g) => g._uid === this._uid)) {
					s.groups.push(this);
				}
			}

			return removed;
		}

		// avoid using super.splice, which creates a new group
		// for the removed sprites
		_splice(start, removalCount, ...sprites) {
			let removed = [];
			let len = this.length;
			let s = start < 0 ? Math.max(len + start, 0) : Math.min(start, len);
			let c = removalCount === undefined ? len - s : Math.min(Math.max(removalCount, 0), len - s);
			for (let i = 0; i < c; i++) removed.push(this[s + i]);
			let shift = sprites.length - c;
			if (shift < 0) {
				for (let i = s + c; i < len; i++) this[i + shift] = this[i];
				this.length += shift;
			} else if (shift > 0) {
				for (let i = len - 1; i >= s + c; i--) this[i + shift] = this[i];
			}
			for (let i = 0; i < sprites.length; i++) this[s + i] = sprites[i];
			return removed;
		}

		pop() {
			return this.splice(this.length - 1, 1)[0];
		}

		shift() {
			return this.splice(0, 1)[0];
		}

		unshift(...sprites) {
			this.splice(0, 0, ...sprites);
			return this.length;
		}

		remove(item) {
			let idx;
			if (typeof item == 'number') {
				idx = item;
				if (item < 0) idx += this.length;
			} else {
				idx = this.lastIndexOf(item);
			}

			if (idx < 0 || idx >= this.length) return;

			return this.splice(idx, 1)[0];
		}

		removeAll() {
			return this.splice(0, this.length);
		}

		delete() {
			this.deleteAll();
			if (!this._isAllSpritesGroup) this.deleted = true;
		}

		deleteAll() {
			while (this.length > 0) {
				this.at(-1).delete();
			}
		}

		_step() {
			this.__step();
			if (this._orbitState) this._orbitNext();
			else if (this._orbitSpeed) this._orbitVel(this._orbitSpeed, this._orbitSpin);
		}

		update() {
			for (let s of this) {
				if (s.autoUpdate) {
					s.update();
				}
			}
			if (this._autoUpdate) this._autoUpdate = null;
		}

		draw() {
			let ogImgMode = $._imageMode || $._getImageMode();
			$.imageMode($.CENTER);

			let g = [...this];
			g.sort((a, b) => a._layer - b._layer);
			for (let s of g) {
				if (s._visible !== false && s.autoDraw) {
					s.draw();
				}
			}
			if (this._autoDraw) this._autoDraw = null;

			$.imageMode(ogImgMode);
		}
	};

	$.Group.prototype.__step = $.Sprite.prototype.__step;
	$.Group.prototype.___step = $.Sprite.prototype.___step;

	$.Visuals.prototype.addAni = $.Group.prototype.addAni = $.Sprite.prototype.addAni;
	$.Visuals.prototype.addAnis = $.Group.prototype.addAnis = $.Sprite.prototype.addAnis;

	class CastInfo {
		constructor(sprite, px, py, nx, ny, fraction, maxDistance) {
			this.sprite = sprite;
			this._px = px;
			this._py = py;
			this._nx = nx;
			this._ny = ny;
			this.distance = fraction * maxDistance;
		}

		get intersect() {
			if (!this._intersect) this._intersect = scaleFrom(this._px, this._py);
			return this._intersect;
		}

		get incidence() {
			if (this._incidence === undefined) this._incidence = $.atan2(this._ny, this._nx);
			return this._incidence;
		}
	}

	const DEBUG_INFO_FIELDS = [
		'bodyCount',
		'shapeCount',
		'contactCount',
		'jointCount',
		'islandCount',
		'stackUsed',
		'staticTreeHeight',
		'treeHeight',
		'byteCount',
		'taskCount',
		'enqueueCount',
		'awakeContactCount',
		'recycledContactCount'
	];

	const PROFILE_FIELDS = [
		'step',
		'pairs',
		'collide',
		'solve',
		'solverSetup',
		'constraints',
		'prepareConstraints',
		'integrateVelocities',
		'warmStart',
		'solveImpulses',
		'integratePositions',
		'relaxImpulses',
		'restitution',
		'storeImpulses',
		'splitIslands',
		'transforms',
		'sensorHits',
		'jointEvents',
		'hitEvents',
		'refit',
		'bullets',
		'sleepIslands',
		'sensors'
	];

	const World = class {
		constructor() {
			this.mod = {};

			const def = b2DefaultWorldDef();
			try {
				def.gravity.Set(0, 0);
				this.wID = wID = b2CreateWorld(def);
				b2World_SetContactRecycleDistance(wID, 0);
			} finally {
				def.delete();
			}

			let _this = this;
			this._gravity = {
				get x() {
					const gravity = b2World_GetGravity(wID);
					try {
						return gravity.x;
					} finally {
						gravity.delete();
					}
				},
				set x(val) {
					val = Math.round(val || 0);
					_this.mod[0] = true;
					for (let s of $.allSprites) s.sleeping = false;
					b2World_SetGravity(wID, TEMP_VEC.Set(val, this.y));
				},
				get y() {
					const gravity = b2World_GetGravity(wID);
					try {
						return gravity.y;
					} finally {
						gravity.delete();
					}
				},
				set y(val) {
					val = Math.round(val || 0);
					_this.mod[0] = true;
					for (let s of $.allSprites) s.sleeping = false;
					b2World_SetGravity(wID, TEMP_VEC.Set(this.x, val));
				}
			};

			this._timeScale = 1;
			this._updateRate = 60;
			this._syncedToFrameRate = true;
			this._lastStepTime = 0;
			this._setTimeStep();
			this.bounceThreshold = 0.19;
			this.physicsTime = 0;
			this.autoStep = true;
			this.subSteps = 4;
			this._pendingCollisionEnds = [];

			this.step = this.physicsUpdate;

			this._callbackHandles = [];
			this._callbackHandles.push(
				b2World_SetPreSolveCallback(
					wID,
					(shapeIdA, shapeIdB, manifold) => {
						const shapeA = shapeDict[shapeIdA.index1];
						const shapeB = shapeDict[shapeIdB.index1];
						if (!shapeA || !shapeB) return;

						const spriteA = shapeA.sprite;
						const spriteB = shapeB.sprite;
						if (!spriteA || !spriteB) return;

						if (spriteA._relation[spriteB._uid] === 1 || spriteB._relation[spriteA._uid] === 1) {
							manifold.pointCount = 0;
						}
					},
					null
				)
			);

			this._callbackHandles.push(
				b2World_SetCustomFilterCallback(wID, (shapeIdA, shapeIdB) => {
					const shapeA = shapeDict[shapeIdA.index1],
						shapeB = shapeDict[shapeIdB.index1],
						spriteA = shapeA?.sprite,
						spriteB = shapeB?.sprite;
					if (!spriteA || !spriteB) return false;
					const isSensorA = shapeA._isSensor,
						isSensorB = shapeB._isSensor;

					// If both shapes are sensors, generate overlap events,
					// or if both are colliders that shouldn't overlap,
					// generate collision events.
					// Otherwise, this returns false to ignore
					// contact between sensors and colliders, also
					// to let colliders pass through each other.
					return (
						(isSensorA && isSensorB) ||
						(!isSensorA && !isSensorB && !(spriteA._relation[spriteB._uid] ?? spriteB._relation[spriteA._uid]))
					);
				})
			);
		}

		_processContacts(events, t, idA, idB) {
			if (t == '_collisions' && this._pendingCollisionEnds.length) {
				for (const [shapeA, shapeB] of this._pendingCollisionEnds) {
					if (!shapeA?.sprite || !shapeB?.sprite || shapeA.sprite._deleted || shapeB.sprite._deleted) {
						continue;
					}
					this._processContactEnd(shapeA, shapeB, t);
				}
				this._pendingCollisionEnds = [];
			}

			for (let i = 0; i < events.beginCount; i++) {
				const evt = events.GetBeginEvent(i);
				try {
					const shapeA = shapeDict[evt[idA].index1],
						shapeB = shapeDict[evt[idB].index1],
						a = shapeA?.sprite,
						b = shapeB?.sprite;
					if (!a || !b || a._deleted || b._deleted) continue;
					const ledgerA = a[t],
						ledgerB = b[t];

					ledgerA[b._uid] = 0;
					ledgerB[a._uid] = 0;

					for (const g of b.groups) {
						if (!ledgerA[g._uid] || ledgerA[g._uid] < 0) {
							ledgerA[g._uid] = 0;
							g[t][a._uid] = 0;
						}
					}

					for (const g of a.groups) {
						if (!ledgerB[g._uid] || ledgerB[g._uid] < 0) {
							ledgerB[g._uid] = 0;
							g[t][b._uid] = 0;
						}
						for (const g2 of b.groups) {
							if (!g[t][g2._uid] || g[t][g2._uid] < 0) {
								g[t][g2._uid] = 0;
								g2[t][g._uid] = 0;
							}
						}
					}
				} finally {
					evt.delete?.();
				}
			}

			for (let i = 0; i < events.endCount; i++) {
				const evt = events.GetEndEvent(i),
					shapeA = shapeDict[evt[idA].index1],
					shapeB = shapeDict[evt[idB].index1];

				if (!shapeA?.sprite || !shapeB?.sprite || shapeA.sprite._deleted || shapeB.sprite._deleted) {
					continue;
				}

				if (t == '_collisions' && shapeA.sprite._phys == 0 && shapeB.sprite._phys == 0) {
					this._pendingCollisionEnds.push([shapeA, shapeB]);
				} else {
					this._processContactEnd(shapeA, shapeB, t);
				}
			}
		}

		_processContactEnd(shapeA, shapeB, t) {
			const a = shapeA.sprite,
				b = shapeB.sprite,
				ledgerA = a[t],
				ledgerB = b[t];

			ledgerA[b._uid] = ledgerA[b._uid] != 0 ? -2 : -4;
			ledgerB[a._uid] = ledgerB[a._uid] != 0 ? -2 : -4;

			for (const g of b.groups) {
				let inContact = false;
				for (const s of g) {
					if (s[t][a._uid] >= 0) {
						inContact = true;
						break;
					}
				}
				if (!inContact) {
					g[t][a._uid] = g[t][a._uid] != 0 ? -2 : -4;
					ledgerA[g._uid] = ledgerA[g._uid] != 0 ? -2 : -4;
				}
			}

			for (const g of a.groups) {
				let inContact = false;
				for (const s of g) {
					if (s[t][b._uid] >= 0) {
						inContact = true;
						break;
					}
				}
				if (!inContact) {
					g[t][b._uid] = g[t][b._uid] != 0 ? -2 : -4;
					ledgerB[g._uid] = ledgerB[g._uid] != 0 ? -2 : -4;
					for (const g2 of b.groups) {
						g[t][g2._uid] = g[t][g2._uid] != 0 ? -2 : -4;
						g2[t][g._uid] = g2[t][g._uid] != 0 ? -2 : -4;
					}
				}
			}
		}

		_processJoints(events) {
			for (let i = 0; i < events.count; i++) {
				const evt = events.GetJointEvent(i);
				try {
					const j = jointDict[evt.jointId.index1];
					j?.onStrain();
				} finally {
					evt.delete?.();
				}
			}
		}

		get allowSleeping() {
			return b2World_IsSleepingEnabled(wID);
		}
		set allowSleeping(val) {
			b2World_EnableSleeping(wID, val);
		}

		get awakeBodies() {
			return b2World_GetAwakeBodyCount(wID);
		}

		get bounceThreshold() {
			return b2World_GetRestitutionThreshold(wID);
		}
		set bounceThreshold(val) {
			b2World_SetRestitutionThreshold(wID, val);
		}

		get debugInfo() {
			const counters = b2World_GetCounters(wID);
			try {
				const debugInfo = {};
				for (const field of DEBUG_INFO_FIELDS) debugInfo[field] = counters[field];
				const colorCounts = Array.from({ length: Box2D.B2_GRAPH_COLOR_COUNT }, (_, i) => counters.GetColorCount(i));
				debugInfo.colorCounts = colorCounts;
				debugInfo.GetColorCount = (index) => colorCounts[index] ?? 0;
				return debugInfo;
			} finally {
				counters.delete();
			}
		}

		get gravity() {
			return this._gravity;
		}
		set gravity(val) {
			b2World_SetGravity(wID, TEMP_VEC.Set(val[0] ?? val.x, val[1] ?? val.y));
		}

		get hitThreshold() {
			return b2World_GetHitEventThreshold(wID);
		}
		set hitThreshold(val) {
			b2World_SetHitEventThreshold(wID, val);
		}

		get meterSize() {
			return meterSize;
		}
		set meterSize(val) {
			meterSize = val;
			visualSlop = meterSize / 120;
		}

		get profile() {
			const profile = b2World_GetProfile(wID);
			try {
				const snapshot = {};
				for (const field of PROFILE_FIELDS) snapshot[field] = profile[field];
				return snapshot;
			} finally {
				profile.delete();
			}
		}

		get timeScale() {
			return this._timeScale;
		}
		set timeScale(val) {
			if (val < 0 || val > 2) {
				return error('world.timeScale must be between 0 and 2');
			}
			if (this._timeScale == val) return;
			this._timeScale = val;
			this._setTimeStep();
		}

		get updateRate() {
			return this._updateRate;
		}
		set updateRate(val) {
			this._updateRate = val;
			this._syncedToFrameRate = val == $._targetFrameRate;
			this._setTimeStep();
		}

		_setTimeStep() {
			this._timeStep = (1 / this._updateRate) * this._timeScale;
		}

		delete() {
			if (this._deleted) return;
			this._deleted = true;
			try {
				b2DestroyWorld(wID);
			} finally {
				for (const handle of this._callbackHandles ?? []) b2World_DeleteCallback(handle);
				this._callbackHandles = [];
				this._drawCmds?.delete();
				this._drawCmds = null;
				for (const sprite of $.allSprites) {
					for (const shape of sprite._shapes ?? []) shape.dispose();
					sprite._chain?.dispose();
				}
				shapeDict = {};
				jointDict = {};
				ZERO_VEC.delete();
				ZERO_ROT.delete();
				NULL_FILTER.delete();
				SCALE_VEC.delete();
				TEMP_VEC.delete();
				CAST_TRANSLATION.delete();
				TEMP_ROT.delete();
			}
		}

		explodeAt(x, y, radius, magnitude, falloff) {
			if (x !== null && typeof x == 'object') {
				let args = [x.x ?? x[0], x.y ?? x[1], y, radius, magnitude, falloff];
				[x, y, radius, magnitude, falloff] = args;
			}
			let e = b2DefaultExplosionDef();
			try {
				e.position = scaleTo(x, y);
				e.radius = radius / meterSize;
				e.impulsePerLength = magnitude || 1;
				e.falloff = falloff || 0.1;
				b2World_Explode(wID, e);
			} finally {
				e.delete();
			}
		}

		getSpritesAt(x, y, radius, group, cameraActiveWhenDrawn) {
			if (x == $.mouse && !$.mouse.isActive) return [];
			if (typeof x == 'object') {
				// shift args if first arg is a position object
				let args = [x.x, x.y, y, radius, group];
				[x, y, radius, group, cameraActiveWhenDrawn] = args;
			}

			radius ??= 0;
			cameraActiveWhenDrawn ??= true;

			const point = scaleTo(x, y);
			const proxy = b2MakeProxy(point, 1, radius / meterSize);
			const shapes = [];
			try {
				b2World_OverlapShape(wID, b2Pos_zero, proxy, NULL_FILTER, (overlapResult) => {
					const { shapeId } = overlapResult;
					if (shapeId) {
						shapes.push(shapeDict[shapeId.index1]);
					}
					return true; // continue searching
				});
			} finally {
				proxy.delete();
			}

			if (!shapes.length) return [];

			group ??= $.allSprites;

			let spriteSet = new Set();

			for (const shape of shapes) {
				const s = shape?.sprite;
				if (!s) continue;
				if (s._cameraActiveWhenDrawn == cameraActiveWhenDrawn) {
					spriteSet.add(s);
				}
			}

			const sprites = [...spriteSet].filter((s) => group.includes(s));
			sprites.sort((a, b) => (a._layer - b._layer) * -1);
			return sprites;
		}

		getSpriteAt(x, y, radius, group) {
			const sprites = this.getSpritesAt(x, y, radius, group);
			return sprites[0];
		}

		physicsUpdate(timeStep) {
			usePhysics = true;
			timeScale = this._timeScale;
			timeStep ??= this._timeStep;

			b2World_Step(wID, timeStep, this.subSteps);
			this.taskSystem?.ClearTasks();

			const collideEvents = b2World_GetContactEvents(wID),
				overlapEvents = b2World_GetSensorEvents(wID),
				jointEvents = b2World_GetJointEvents(wID);
			try {
				this._processContacts(collideEvents, '_collisions', 'shapeIdA', 'shapeIdB');
				this._processContacts(overlapEvents, '_overlappers', 'sensorShapeId', 'visitorShapeId');
				this._processJoints(jointEvents);
			} finally {
				collideEvents.delete();
				overlapEvents.delete();
				jointEvents.delete();
			}

			this.physicsTime += timeStep;

			this._sync();

			let sprites = Object.values($.q5play.sprites);
			let groups = Object.values($.q5play.groups);

			for (let s of sprites) s._step();
			for (let g of groups) g._step();

			for (let s of sprites) {
				s.___step();
			}
			for (let g of groups) {
				g.___step();
			}

			if (this.autoStep) this.autoStep = null;
		}

		_sync() {
			jointStack = [];
			shapeStack = [];

			b2World_Draw(wID, drawCmds.GetDebugDraw());

			let cmdPtr = drawCmds.GetCommandsData(),
				cmdSize = drawCmds.GetCommandsSize(),
				cmdStride = drawCmds.GetCommandStride(),
				offset = cmdPtr,
				renderJointForces = $.q5play.renderJointForces,
				s;

			for (let i = 0; i < cmdSize; i++, offset += cmdStride) {
				// workaround that unpacks data from
				// the shape material's customColor
				const customColor = Box2D.HEAPU32[(offset + 4) >> 2],
					uid = customColor & 0xffffff,
					isSensor = (customColor >>> 25) & 0x1,
					isFirstShape = (customColor >>> 26) & 0x1;

				s = $.q5play.sprites[uid];

				let type = Box2D.HEAPU8[offset];

				if (type == 7) {
					continue;
				}

				let vertexCount = Box2D.HEAPU16[(offset + 8) >> 1];

				let dataLen = 4;
				if (type == 1) dataLen = 5 + vertexCount * 2;
				else if (type == 3 || type == 4) dataLen = 5;
				let data = new Float32Array(Box2D.HEAPU8.buffer, offset + 12, dataLen);

				if (!s) {
					if (type == 0 && renderJointForces) jointStack.push(data);
					continue;
				}

				// always keep position in sync since it has a low performance cost
				// unless the shape is a chain
				if (type < 4 || (type == 4 && !s._hasCapsuleChain)) {
					s._posX = data[0] * meterSize;
					s._posY = data[1] * meterSize;
				}

				s._velSynced = false;
				s._vel._magCached = false;

				if (!s.visible) {
					continue;
				}

				if (s._hasImagery || s._userDefinedDraw) {
					s._rotation = Math.atan2(data[2], data[3]) * RADTODEG;
				}

				if (s.debug || (!isSensor && !s._hasImagery && !s._userDefinedDraw)) {
					shapeStack.push({ type, sprite: s, isSensor, isFirstShape, data, vertexCount });
				}
			}
		}

		get realTime() {
			return $.millis() / 1000;
		}

		rayCast(startPos, direction, maxDistance) {
			let sprites = this.rayCastAll(startPos, direction, maxDistance, () => true);
			return sprites[0];
		}

		rayCastAll(startPos, direction, maxDistance, limiter) {
			castID++;
			const startX = startPos.x ?? startPos[0];
			const startY = startPos.y ?? startPos[1];

			let endX, endY;
			if (typeof direction == 'number') {
				maxDistance ??= 10000;
				endX = startX + maxDistance * $.cos(direction);
				endY = startY + maxDistance * $.sin(direction);
			} else {
				const endPos = direction;
				limiter = maxDistance;
				endX = endPos.x ?? endPos[0];
				endY = endPos.y ?? endPos[1];
			}

			const origin = scaleTo(startX, startY);
			const translation = CAST_TRANSLATION.Set((endX - startX) / meterSize, (endY - startY) / meterSize);

			const results = [];

			b2World_CastRay(wID, origin, translation, NULL_FILTER, (castResult) => {
				const shape = shapeDict[castResult.shapeId.index1];
				if (shape?.sprite) {
					const s = shape.sprite;
					// if casting from the sprite or the sprite was already hit by this cast
					if (s._uid === startPos._uid || s._castID == castID) return 1; // continue casting

					s._castID = castID;
					s.cast = new CastInfo(
						s,
						castResult.point.x,
						castResult.point.y,
						castResult.normal.x,
						castResult.normal.y,
						castResult.fraction,
						maxDistance
					);
					results.push(s);

					if (limiter && limiter(s)) return 0; // stop raycast
				}
				return 1; // continue to collect all hits
			});

			// sort results by distance from start
			results.sort((a, b) => a.cast.distance - b.cast.distance);
			return results;
		}

		circleCast(startPos, direction, radius, maxDistance) {
			let sprites = this.circleCastAll(startPos, direction, radius, maxDistance, () => true);
			return sprites[0];
		}

		circleCastAll(startPos, direction, radius, maxDistance, limiter) {
			castID++;
			const startX = startPos.x ?? startPos[0];
			const startY = startPos.y ?? startPos[1];

			let endX, endY;
			if (typeof direction == 'number') {
				maxDistance ??= 10000;
				endX = startX + maxDistance * $.cos(direction);
				endY = startY + maxDistance * $.sin(direction);
			} else {
				const endPos = direction;
				if (typeof maxDistance == 'function') limiter = maxDistance;
				endX = endPos.x ?? endPos[0];
				endY = endPos.y ?? endPos[1];
				maxDistance = Math.sqrt((endX - startX) ** 2 + (endY - startY) ** 2);
			}

			const center = scaleTo(startX, startY);
			const proxy = b2MakeProxy(center, 1, radius / meterSize);
			const translation = CAST_TRANSLATION.Set((endX - startX) / meterSize, (endY - startY) / meterSize);

			const results = [];

			try {
				b2World_CastShape(wID, b2Pos_zero, proxy, translation, NULL_FILTER, (castResult) => {
					const shape = shapeDict[castResult.shapeId.index1];
					if (shape?.sprite) {
						const s = shape.sprite;
						// if casting from the sprite or the sprite was already hit by this cast
						if (s._uid === startPos._uid || s._castID == castID) return 1; // continue casting

						s._castID = castID;
						s.cast = new CastInfo(
							s,
							castResult.point.x,
							castResult.point.y,
							castResult.normal.x,
							castResult.normal.y,
							castResult.fraction,
							maxDistance
						);
						results.push(s);

						if (limiter && limiter(s)) return 0; // stop cast
					}
					return 1; // continue to collect all hits
				});
			} finally {
				proxy.delete();
			}

			// sort results by distance from start
			results.sort((a, b) => a.cast.distance - b.cast.distance);
			return results;
		}
	};

	const Camera = class {
		constructor() {
			// camera position
			this._pos = $.createVector.call($, 0, 0);

			// camera translation
			this.__pos = { x: 0, y: 0, rounded: {} };

			this.isActive = false;

			this.bound = {
				min: { x: 0, y: 0 },
				max: { x: 0, y: 0 }
			};

			this._zoomIdx = -1;

			this._zoom = 1;

			this._destIdx = 0;
		}

		get pos() {
			return { x: this._pos.x, y: this._pos.y };
		}
		set pos(val) {
			this.x = val[0] ?? val.x;
			this.y = val[1] ?? val.y;
		}

		get position() {
			return this._pos;
		}
		set position(val) {
			this.x = val[0] ?? val.x;
			this.y = val[1] ?? val.y;
		}

		_calcBoundsX(val) {
			let mod = $.canvas.hw / this._zoom;
			this.bound.min.x = val - mod;
			this.bound.max.x = val + mod;
		}

		_calcBoundsY(val) {
			let mod = $.canvas.hh / this._zoom;
			this.bound.min.y = val - mod;
			this.bound.max.y = val + mod;
		}

		_updatePointers() {
			const m = $.mouse;
			m._update();
			if (!$.pointers.length) {
				mockPointer.x = m.x;
				mockPointer.y = m.y;
			} else {
				for (let p of $.pointers) p._update();
			}
		}

		get x() {
			return this._pos.x;
		}
		set x(val) {
			if (val === undefined || isNaN(val)) return;
			this._pos.x = val;
			let x = -val;
			if ($._c2d) x += $.canvas.hw / this._zoom;
			this.__pos.x = x;
			if ($.allSprites.pixelPerfect) {
				this.__pos.rounded.x = Math.round(x);
			}
			this._calcBoundsX(val);
			this._updatePointers();
		}

		get y() {
			return this._pos.y;
		}
		set y(val) {
			if (val === undefined || isNaN(val)) return;
			this._pos.y = val;
			let y = -val;
			if ($._c2d) y += $.canvas.hh / this._zoom;
			this.__pos.y = y;
			if ($.allSprites.pixelPerfect) {
				this.__pos.rounded.y = Math.round(y);
			}
			this._calcBoundsY(val);
			this._updatePointers();
		}

		get zoom() {
			return this._zoom;
		}
		set zoom(val) {
			if (val === undefined || isNaN(val)) return;
			this._zoom = val;
			let x = -this._pos.x;
			if ($._c2d) x += $.canvas.hw / val;
			let y = -this._pos.y;
			if ($._c2d) y += $.canvas.hh / val;
			this.__pos.x = x;
			this.__pos.y = y;
			if ($.allSprites.pixelPerfect) {
				this.__pos.rounded.x = Math.round(x);
				this.__pos.rounded.y = Math.round(y);
			}
			this._calcBoundsX(this._pos.x);
			this._calcBoundsY(this._pos.y);
		}

		moveTo(x, y, speed) {
			if (x === undefined) return;
			if (isNaN(x)) {
				speed = y;
				y = x.y;
				x = x.x;
			}
			speed ??= 1;
			if (speed <= 0) {
				warn('camera.moveTo: speed should be a positive number');
				return Promise.resolve(false);
			}
			let a = y - this.y;
			let b = x - this.x;
			let c = Math.sqrt(a * a + b * b);
			let percent = speed / c;
			let velX = b * percent;
			let velY = a * percent;

			this._destIdx++;
			let destIdx = this._destIdx;
			let steps = Math.ceil(c / speed);

			return (async () => {
				for (let i = 0; i < steps; i++) {
					this.x += velX;
					this.y += velY;

					await $.delay();
					if (destIdx != this._destIdx) return false;
				}
				this.x = x;
				this.y = y;
				return true;
			})();
		}

		zoomTo(target, speed) {
			if (target == this._zoom) return Promise.resolve(true);
			speed ??= 0.1;
			let delta = Math.abs(target - this._zoom);
			let frames = Math.round(delta / speed);
			if (target < this.zoom) speed = -speed;

			this._zoomIdx++;
			let zoomIdx = this._zoomIdx;

			return (async () => {
				for (let i = 0; i < frames; i++) {
					if (zoomIdx != this._zoomIdx) return false;
					this.zoom += speed;
					await $.delay();
				}
				this.zoom = target;
				return true;
			})();
		}

		on() {
			if (!this.isActive) {
				$.push();
				$.scale(this._zoom);
				if (!$.allSprites.pixelPerfect) {
					$.translate(this.__pos.x, this.__pos.y);
				} else {
					this.__pos.rounded.x ??= Math.round(this.__pos.x);
					this.__pos.rounded.y ??= Math.round(this.__pos.y);
					$.translate(this.__pos.rounded.x, this.__pos.rounded.y);
				}
				this.isActive = cameraOn = true;
			}
		}

		off() {
			if (this.isActive) {
				$.pop();
				this.isActive = cameraOn = false;
			}
		}
	}; // end camera class

	$.Joint = class {
		constructor(spriteA, spriteB, type) {
			let a = spriteA,
				b = spriteB;

			if (!a?._isSprite || !b?._isSprite) {
				throw new Error('The Joint constructor requires two sprites as input.');
			}

			this.spriteA = a;
			this.spriteB = b;
			this.type = type ??= 'glue';
			this.visible = true;
			this.deleted = false;
			this._springiness = 0;

			if (!a._shapes.length) a.addDefaultSensors();
			if (!b._shapes.length) b.addDefaultSensors();

			this._oAx = this._oAy = this._oBx = this._oBy = 0;

			let _this = this;

			if (type != 'wheel') {
				this._offsetA = {};

				Object.defineProperty(this._offsetA, 'x', {
					get() {
						let val = _this._oAx;
						return friendlyRounding ? fixRound(val) : val;
					},
					set(val) {
						_this._setOffsetA(val, _this._oAy);
					}
				});

				Object.defineProperty(this._offsetA, 'y', {
					get() {
						let val = _this._oAy;
						return friendlyRounding ? fixRound(val) : val;
					},
					set(val) {
						_this._setOffsetA(_this._oAx, val);
					}
				});
			}

			this._offsetB = {};

			Object.defineProperty(this._offsetB, 'x', {
				get() {
					let val = _this._oBx;
					return friendlyRounding ? fixRound(val) : val;
				},
				set(val) {
					_this._setOffsetB(val, _this._oBy);
				}
			});

			Object.defineProperty(this._offsetB, 'y', {
				get() {
					let val = _this._oBy;
					return friendlyRounding ? fixRound(val) : val;
				},
				set(val) {
					_this._setOffsetB(_this._oBx, val);
				}
			});

			a.joints.push(this);
			if (a != b) b.joints.push(this);

			if (type != 'glue') return;

			const j = b2DefaultWeldJointDef();
			try {
				this._init(j);
				this.jID = b2CreateWeldJoint(wID, j);
			} finally {
				j.delete();
			}
			jointDict[this.jID.index1] = this;

			this.forceThreshold = 500;
			this.torqueThreshold = 500;
		}

		_init(j) {
			let a = this.spriteA,
				b = this.spriteB;

			j.base.bodyIdA = a.bdID;
			j.base.bodyIdB = b.bdID;

			const localPoint = b2Body_GetLocalPoint(b.bdID, scaleTo(a.x, a.y));
			try {
				j.base.localFrameB.p = localPoint;
			} finally {
				localPoint.delete();
			}

			const qA = b2Body_GetRotation(a.bdID);
			const qB = b2Body_GetRotation(b.bdID);
			try {
				j.base.localFrameA.q.SetAngle(qB.GetAngle() - qA.GetAngle());
			} finally {
				qA.delete();
				qB.delete();
			}

			return j;
		}

		_display() {
			this._draw(
				this.spriteA.x + this._oAx,
				this.spriteA.y + this._oAy,
				this.spriteB.x + this._oBx,
				this.spriteB.y + this._oBy
			);
			this.visible = null;
		}

		_draw(xA, yA, xB, yB) {
			if (xB || yB) $.line(xA, yA, xB, yB);
			else $.point(xA, yA);
		}

		get draw() {
			return this._display;
		}
		set draw(val) {
			this._draw = val;
		}

		get collideConnected() {
			return b2Joint_GetCollideConnected(this.jID);
		}
		set collideConnected(val) {
			b2Joint_SetCollideConnected(this.jID, val);
		}

		get reactionForce() {
			const force = b2Joint_GetConstraintForce(this.jID);
			try {
				return { x: force.x, y: force.y };
			} finally {
				force.delete();
			}
		}

		get reactionTorque() {
			return b2Joint_GetConstraintTorque(this.jID);
		}

		get forceThreshold() {
			return b2Joint_GetForceThreshold(this.jID);
		}
		set forceThreshold(val) {
			b2Joint_SetForceThreshold(this.jID, val);
		}

		get torqueThreshold() {
			return b2Joint_GetTorqueThreshold(this.jID);
		}
		set torqueThreshold(val) {
			b2Joint_SetTorqueThreshold(this.jID, val);
		}

		onStrain() {
			this.spriteA.speed = 0;
			this.spriteA.rotationSpeed = 0;

			this.spriteB.speed = 0;
			this.spriteB.rotationSpeed = 0;

			this.delete();
		}

		_setOffsetA(x, y) {
			const t = b2Joint_GetLocalFrameA(this.jID);
			try {
				t.p = scaleTo(x, y);
				b2Joint_SetLocalFrameA(this.jID, t);
				b2Joint_WakeBodies(this.jID);

				this._oAx = x;
				this._oAy = y;
			} finally {
				t.delete();
			}
		}

		_setOffsetB(x, y) {
			const t = b2Joint_GetLocalFrameB(this.jID);
			try {
				t.p = scaleTo(x, y);
				b2Joint_SetLocalFrameB(this.jID, t);
				b2Joint_WakeBodies(this.jID);

				this._oBx = x;
				this._oBy = y;
			} finally {
				t.delete();
			}
		}

		get offsetA() {
			return this._offsetA;
		}
		set offsetA(val) {
			const x = val[0] ?? val.x,
				y = val[1] ?? val.y;

			this._setOffsetA(x, y);
		}

		get offsetB() {
			return this._offsetB;
		}
		set offsetB(val) {
			const x = val[0] ?? val.x,
				y = val[1] ?? val.y;

			this._setOffsetB(x, y);
		}

		_springMap(val) {
			if (val > 0) {
				this._springiness = val;
				if (val < 0.1) {
					val = $.map(val, 0, 0.1, 30, 4);
				} else if (val < 0.5) {
					val = $.map(val, 0.1, 0.5, 4, 2.5);
				} else if (val < 0.8) {
					val = $.map(val, 0.5, 0.8, 2.5, 1);
				} else if (val < 0.9) {
					val = $.map(val, 0.8, 0.9, 1, 0.5);
				} else {
					val = $.map(val, 0.9, 1.0, 0.5, 0.2);
				}
			}
			return val;
		}

		delete() {
			if (this.deleted) return;

			const a = this.spriteA,
				b = this.spriteB;

			a.joints.splice(a.joints.indexOf(this), 1);
			b.joints.splice(b.joints.indexOf(this), 1);

			try {
				b2DestroyJoint(this.jID);
			} finally {
				delete jointDict[this.jID.index1];
				this.deleted = true;
			}
		}
	};

	$.GlueJoint = class extends $.Joint {
		constructor(spriteA, spriteB) {
			super(spriteA, spriteB, 'glue');
		}

		get springiness() {
			return this._springiness;
		}
		set springiness(val) {
			val = this._springMap(val);
			Box2D.b2WeldJoint_SetLinearHertz(this.jID, val);
			Box2D.b2WeldJoint_SetAngularHertz(this.jID, val);
		}

		get damping() {
			return Box2D.b2WeldJoint_GetLinearDampingRatio(this.jID);
		}
		set damping(val) {
			Box2D.b2WeldJoint_SetLinearDampingRatio(this.jID, val);
			Box2D.b2WeldJoint_SetAngularDampingRatio(this.jID, val);
		}
	};

	$.DistanceJoint = class extends $.Joint {
		constructor(spriteA, spriteB) {
			super(spriteA, spriteB, 'distance');

			const j = b2DefaultDistanceJointDef();
			try {
				this._init(j);
				j.length = $.dist(spriteA.x, spriteA.y, spriteB.x, spriteB.y) / meterSize;
				j.enableSpring = true;
				this.jID = b2CreateDistanceJoint(wID, j);
			} finally {
				j.delete();
			}
			jointDict[this.jID.index1] = this;
		}

		get currentLength() {
			return Box2D.b2DistanceJoint_GetCurrentLength(this.jID) * meterSize;
		}

		get length() {
			return Box2D.b2DistanceJoint_GetRestLength(this.jID) * meterSize;
		}
		set length(val) {
			Box2D.b2DistanceJoint_SetRestLength(this.jID, val / meterSize);
		}

		get limitsEnabled() {
			return Box2D.b2DistanceJoint_IsLimitEnabled(this.jID);
		}
		set limitsEnabled(val) {
			return Box2D.b2DistanceJoint_EnableLimit(this.jID, val);
		}

		get lowerLimit() {
			return Box2D.b2DistanceJoint_GetLowerLimit(this.jID) * meterSize;
		}

		get upperLimit() {
			return Box2D.b2DistanceJoint_GetUpperLimit(this.jID) * meterSize;
		}

		get minLength() {
			return Box2D.b2DistanceJoint_GetLowerLimit(this.jID) * meterSize;
		}

		get maxLength() {
			return Box2D.b2DistanceJoint_GetUpperLimit(this.jID) * meterSize;
		}

		set range(val) {
			let min, max;
			if (typeof val == 'number') {
				val /= 2;
				min = -val;
				max = val;
			} else {
				min = val[0];
				max = val[1];
			}
			Box2D.b2DistanceJoint_SetLimits(this.jID, min / meterSize, max / meterSize);
		}

		get springEnabled() {
			return Box2D.b2DistanceJoint_IsSpringEnabled(this.jID);
		}
		set springEnabled(val) {
			return Box2D.b2DistanceJoint_EnableSpring(this.jID, val);
		}

		get springiness() {
			return this._springiness;
		}
		set springiness(val) {
			val = this._springMap(val);
			Box2D.b2DistanceJoint_SetSpringHertz(this.jID, val);
		}

		get damping() {
			return Box2D.b2DistanceJoint_GetSpringDampingRatio(this.jID);
		}
		set damping(val) {
			Box2D.b2DistanceJoint_SetSpringDampingRatio(this.jID, val);
		}

		get motorEnabled() {
			return Box2D.b2DistanceJoint_IsMotorEnabled(this.jID);
		}
		set motorEnabled(val) {
			Box2D.b2DistanceJoint_EnableMotor(this.jID, val);
		}

		get speed() {
			return Box2D.b2DistanceJoint_GetTargetMotorSpeed(this.jID);
		}
		set speed(val) {
			Box2D.b2DistanceJoint_SetTargetMotorSpeed(this.jID, val);
		}

		get maxPower() {
			return Box2D.b2DistanceJoint_GetMaxMotorForce(this.jID);
		}
		set maxPower(val) {
			Box2D.b2DistanceJoint_SetMaxMotorForce(this.jID, val);
		}

		get power() {
			return Box2D.b2DistanceJoint_GetCurrentMotorForce(this.jID);
		}
	};

	$.WheelJoint = class extends $.Joint {
		constructor(spriteA, spriteB) {
			super(spriteA, spriteB, 'wheel');

			this._angle = $._angleMode == DEGREES ? 90 : Math.PI / 2;
			this._motorEnabled = false;

			const j = b2DefaultWheelJointDef(wID);
			try {
				this._init(j);
				j.enableSpring = true;
				j.hertz = 4;
				j.dampingRatio = 0.7;
				j.enableMotor = false; // neutral by default
				j.maxMotorTorque = 1000;
				this.jID = b2CreateWheelJoint(wID, j);
			} finally {
				j.delete();
			}
			jointDict[this.jID.index1] = this;

			this._springiness = 0.1;
		}

		_init(j) {
			let a = this.spriteA,
				b = this.spriteB;

			j.base.bodyIdA = a.bdID;
			j.base.bodyIdB = b.bdID;

			let rad = this._angle;
			if ($._angleMode == DEGREES) rad *= DEGTORAD;
			j.base.localFrameA.q.SetAngle(rad);

			let pivot = scaleTo(b.x, b.y);
			const localPoint = b2Body_GetLocalPoint(a.bdID, pivot);
			try {
				j.base.localFrameA.p = localPoint;
			} finally {
				localPoint.delete();
			}

			return j;
		}

		_display() {}

		get angle() {
			return this._angle;
		}
		set angle(val) {
			if (val == this._angle) return;
			this._angle = val;
			let rad = $._angleMode == DEGREES ? val * DEGTORAD : val;

			let t = b2Joint_GetLocalFrameA(this.jID);
			try {
				t.q.SetAngle(rad);
				b2Joint_SetLocalFrameA(this.jID, t);
				b2Joint_WakeBodies(this.jID);
			} finally {
				t.delete();
			}
		}

		get springEnabled() {
			return Box2D.b2WheelJoint_IsSpringEnabled(this.jID);
		}
		set springEnabled(val) {
			Box2D.b2WheelJoint_EnableSpring(this.jID, val);
		}

		get springiness() {
			return this._springiness;
		}
		set springiness(val) {
			val = this._springMap(val);
			Box2D.b2WheelJoint_SetSpringHertz(this.jID, val);
		}

		get damping() {
			return Box2D.b2WheelJoint_GetSpringDampingRatio(this.jID);
		}
		set damping(val) {
			Box2D.b2WheelJoint_SetSpringDampingRatio(this.jID, val);
		}

		get limitsEnabled() {
			return Box2D.b2WheelJoint_IsLimitEnabled(this.jID);
		}
		set limitsEnabled(val) {
			Box2D.b2WheelJoint_EnableLimit(this.jID, val);
		}

		get lowerLimit() {
			return Box2D.b2WheelJoint_GetLowerLimit(this.jID) * meterSize;
		}

		get upperLimit() {
			return Box2D.b2WheelJoint_GetUpperLimit(this.jID) * meterSize;
		}

		set range(val) {
			let min, max;
			if (typeof val == 'number') {
				val /= 2;
				min = -val;
				max = val;
			} else {
				min = val[0];
				max = val[1];
			}
			Box2D.b2WheelJoint_SetLimits(this.jID, min / meterSize, max / meterSize);
		}

		get motorEnabled() {
			return Box2D.b2WheelJoint_IsMotorEnabled(this.jID);
		}
		set motorEnabled(val) {
			Box2D.b2WheelJoint_EnableMotor(this.jID, val);
			this._motorEnabled = val;
		}

		get maxPower() {
			return Box2D.b2WheelJoint_GetMaxMotorTorque(this.jID);
		}
		set maxPower(val) {
			if (val > 0 && !this._motorEnabled) this.motorEnabled = true;
			Box2D.b2WheelJoint_SetMaxMotorTorque(this.jID, val);
			b2Joint_WakeBodies(this.jID);
		}

		get power() {
			return Box2D.b2WheelJoint_GetCurrentMotorTorque(this.jID);
		}

		get speed() {
			// if in neutral, return the wheel's angular velocity
			if (!this._motorEnabled) return this.spriteB.rotationSpeed;
			return Box2D.b2WheelJoint_GetTargetMotorSpeed(this.jID);
		}
		set speed(val) {
			if (!this._motorEnabled) this.motorEnabled = true;
			Box2D.b2WheelJoint_SetTargetMotorSpeed(this.jID, val);
			b2Joint_WakeBodies(this.jID);
		}
	};

	$.HingeJoint = class extends $.Joint {
		constructor(spriteA, spriteB) {
			super(spriteA, spriteB, 'hinge');

			const j = b2DefaultRevoluteJointDef();
			try {
				this._init(j);
				this.jID = b2CreateRevoluteJoint(wID, j);
			} finally {
				j.delete();
			}
			jointDict[this.jID.index1] = this;
		}

		get angle() {
			let ang = Box2D.b2RevoluteJoint_GetCurrentAngle(this.jID);
			if ($._angleMode == 'radians') return ang;
			return ang * DEGTORAD;
		}

		get springEnabled() {
			return Box2D.b2RevoluteJoint_IsSpringEnabled(this.jID);
		}
		set springEnabled(val) {
			return Box2D.b2RevoluteJoint_EnableSpring(this.jID, val);
		}

		get springiness() {
			return this._springiness;
		}
		set springiness(val) {
			val = this._springMap(val);
			Box2D.b2RevoluteJoint_SetSpringHertz(this.jID, val);
		}

		get damping() {
			return Box2D.b2RevoluteJoint_GetSpringDampingRatio(this.jID);
		}
		set damping(val) {
			Box2D.b2RevoluteJoint_SetSpringDampingRatio(this.jID, val);
		}

		get limitsEnabled() {
			return Box2D.b2RevoluteJoint_IsLimitEnabled(this.jID);
		}
		set limitsEnabled(val) {
			return Box2D.b2RevoluteJoint_EnableLimit(this.jID, val);
		}

		get minAngle() {
			return Box2D.b2RevoluteJoint_GetLowerLimit(this.jID);
		}

		get maxAngle() {
			return Box2D.b2RevoluteJoint_GetUpperLimit(this.jID);
		}

		set range(val) {
			let min, max;
			if (typeof val == 'number') {
				val /= 2;
				min = -val;
				max = val;
			} else {
				min = val[0];
				max = val[1];
			}
			if ($._angleMode == DEGREES) {
				min *= DEGTORAD;
				max *= DEGTORAD;
			}
			Box2D.b2RevoluteJoint_SetLimits(this.jID, min, max);
		}

		get motorEnabled() {
			return Box2D.b2RevoluteJoint_IsMotorEnabled(this.jID);
		}
		set motorEnabled(val) {
			Box2D.b2RevoluteJoint_EnableMotor(this.jID, val);
		}

		get speed() {
			return Box2D.b2RevoluteJoint_GetTargetMotorSpeed(this.jID);
		}
		set speed(val) {
			Box2D.b2RevoluteJoint_SetTargetMotorSpeed(this.jID, val);
		}

		get power() {
			return Box2D.b2RevoluteJoint_GetCurrentMotorTorque(this.jID);
		}

		get maxPower() {
			return Box2D.b2RevoluteJoint_GetMaxMotorTorque(this.jID);
		}
		set maxPower(val) {
			Box2D.b2RevoluteJoint_SetMaxMotorTorque(this.jID, val);
		}
	};

	$.SliderJoint = class extends $.Joint {
		constructor(spriteA, spriteB) {
			super(spriteA, spriteB, 'slider');

			const j = b2DefaultPrismaticJointDef();
			try {
				this._init(j);
				j.enableLimit = false;
				j.enableMotor = true;
				j.maxMotorForce = 10;
				j.motorSpeed = 0;
				this.jID = b2CreatePrismaticJoint(wID, j);
			} finally {
				j.delete();
			}
			jointDict[this.jID.index1] = this;
		}

		_init(j) {
			let a = this.spriteA,
				b = this.spriteB;

			j.base.bodyIdA = a.bdID;
			j.base.bodyIdB = b.bdID;

			// set the anchor at sprite A's position in B's local frame
			const localPoint = b2Body_GetLocalPoint(b.bdID, scaleTo(a.x, a.y));
			try {
				j.base.localFrameB.p = localPoint;
			} finally {
				localPoint.delete();
			}

			// align the slide axis with the vector from A to B
			let dx = b.x - a.x;
			let dy = b.y - a.y;
			let len = Math.sqrt(dx * dx + dy * dy);
			let angle = len > 0 ? Math.atan2(dy, dx) : 0;

			const qA = b2Body_GetRotation(a.bdID);
			const qB = b2Body_GetRotation(b.bdID);
			try {
				j.base.localFrameA.q.SetAngle(angle - qA.GetAngle());
				j.base.localFrameB.q.SetAngle(angle - qB.GetAngle());
			} finally {
				qA.delete();
				qB.delete();
			}

			return j;
		}

		get translation() {
			return Box2D.b2PrismaticJoint_GetCurrentTranslation(this.jID) * meterSize;
		}

		get limitsEnabled() {
			return Box2D.b2PrismaticJoint_IsLimitEnabled(this.jID);
		}
		set limitsEnabled(val) {
			Box2D.b2PrismaticJoint_EnableLimit(this.jID, val);
		}

		get lowerLimit() {
			return Box2D.b2PrismaticJoint_GetLowerLimit(this.jID) * meterSize;
		}

		get upperLimit() {
			return Box2D.b2PrismaticJoint_GetUpperLimit(this.jID) * meterSize;
		}

		set range(val) {
			let min, max;
			if (typeof val == 'number') {
				val /= 2;
				min = -val;
				max = val;
			} else {
				min = val[0];
				max = val[1];
			}
			Box2D.b2PrismaticJoint_SetLimits(this.jID, min / meterSize, max / meterSize);
			Box2D.b2PrismaticJoint_EnableLimit(this.jID, true);
		}

		get springEnabled() {
			return Box2D.b2PrismaticJoint_IsSpringEnabled(this.jID);
		}
		set springEnabled(val) {
			Box2D.b2PrismaticJoint_EnableSpring(this.jID, val);
		}

		get springiness() {
			return this._springiness;
		}
		set springiness(val) {
			val = this._springMap(val);
			Box2D.b2PrismaticJoint_SetSpringHertz(this.jID, val);
		}

		get damping() {
			return Box2D.b2PrismaticJoint_GetSpringDampingRatio(this.jID);
		}
		set damping(val) {
			Box2D.b2PrismaticJoint_SetSpringDampingRatio(this.jID, val);
		}

		get motorEnabled() {
			return Box2D.b2PrismaticJoint_IsMotorEnabled(this.jID);
		}
		set motorEnabled(val) {
			Box2D.b2PrismaticJoint_EnableMotor(this.jID, val);
		}

		get speed() {
			return Box2D.b2PrismaticJoint_GetTargetMotorSpeed(this.jID);
		}
		set speed(val) {
			Box2D.b2PrismaticJoint_SetTargetMotorSpeed(this.jID, val);
			b2Joint_WakeBodies(this.jID);
		}

		get maxPower() {
			return Box2D.b2PrismaticJoint_GetMaxMotorForce(this.jID);
		}
		set maxPower(val) {
			Box2D.b2PrismaticJoint_SetMaxMotorForce(this.jID, val);
		}

		get power() {
			return Box2D.b2PrismaticJoint_GetCurrentMotorForce(this.jID);
		}

		get energy() {
			return Box2D.b2PrismaticJoint_GetCurrentSpeed(this.jID);
		}
	};

	$.GrabberJoint = class extends $.Joint {
		constructor(grabPoint, sprite) {
			sprite ??= grabPoint;
			super(sprite, sprite, 'grabber');

			const bd = b2DefaultBodyDef();
			try {
				bd.type = bodyTypes[2]; // KIN
				bd.enableSleep = false;
				this._target = { x: 0, y: 0, bdID: b2CreateBody(wID, bd) };
			} finally {
				bd.delete();
			}

			const j = b2DefaultMotorJointDef();
			try {
				j.base.bodyIdA = this._target.bdID;
				j.base.bodyIdB = sprite.bdID;
				j.linearHertz = 7.5;
				j.linearDampingRatio = 1.0;

				// the grab point must be expressed in the sprite's local frame
				// so it accounts for the sprite's current rotation
				const gx = grabPoint[0] ?? grabPoint.x ?? sprite.x,
					gy = grabPoint[1] ?? grabPoint.y ?? sprite.y;
				const localPoint = b2Body_GetLocalPoint(sprite.bdID, scaleTo(gx, gy));
				try {
					j.base.localFrameB.p = localPoint;
				} finally {
					localPoint.delete();
				}

				const data = b2Body_GetMassData(sprite.bdID);
				try {
					j.maxSpringForce = 500 * data.mass;

					if (data.mass) {
						let lever = Math.sqrt(data.rotationalInertia / data.mass);
						j.maxVelocityTorque = 0.25 * lever * data.mass;
					}
				} finally {
					data.delete();
				}

				this.jID = b2CreateMotorJoint(wID, j);
			} finally {
				j.delete();
			}

			this.target = grabPoint;
			this.sprite = sprite;
		}

		delete() {
			if (this.deleted) return;
			try {
				super.delete();
			} finally {
				b2DestroyBody(this._target.bdID);
			}
		}

		_draw() {
			$.line(this._target.x, this._target.y, this.spriteB.x, this.spriteB.y);
		}

		get target() {
			return this._target;
		}
		set target(pos) {
			let x = pos[0] ?? pos.x ?? 0,
				y = pos[1] ?? pos.y ?? 0;

			this._target.x = x;
			this._target.y = y;

			let t = new b2Transform();
			try {
				t.p.Set(x / meterSize, y / meterSize);
				t.q.SetAngle(0);
				b2Body_SetTargetTransform(this._target.bdID, t, $.world._timeStep, true);
			} finally {
				t.delete();
			}
		}

		get maxForce() {
			return Box2D.b2MotorJoint_GetMaxSpringForce(this.jID);
		}
		set maxForce(val) {
			Box2D.b2MotorJoint_SetMaxSpringForce(this.jID, val);
		}

		get maxTorque() {
			return Box2D.b2MotorJoint_GetMaxSpringTorque(this.jID);
		}
		set maxTorque(val) {
			Box2D.b2MotorJoint_SetMaxSpringTorque(this.jID, val);
		}
	};

	class Scale {
		constructor() {
			let _this = this;
			Object.defineProperties(this, {
				x: {
					get() {
						return _this._x;
					},
					set(val) {
						if (val == _this._x) return;
						_this._x = val;
						_this._avg = (_this._x + _this._y) * 0.5;
					},
					configurable: true,
					enumerable: true
				},
				y: {
					get() {
						return _this._y;
					},
					set(val) {
						if (val == _this._y) return;
						_this._y = val;
						_this._avg = (_this._x + _this._y) * 0.5;
					},
					configurable: true,
					enumerable: true
				},
				_x: {
					value: 1,
					enumerable: false,
					writable: true
				},
				_y: {
					value: 1,
					enumerable: false,
					writable: true
				},
				_avg: {
					value: 1,
					enumerable: false,
					writable: true
				}
			});
		}

		valueOf() {
			return this._avg;
		}
	}

	function isArrowFunction(fn) {
		return (
			fn.name == 'jsobj' || // brython lambda function check
			!/^(?:(?:\/\*[^(?:\*\/)]*\*\/\s*)|(?:\/\/[^\r\n]*))*\s*(?:(?:(?:async\s(?:(?:\/\*[^(?:\*\/)]*\*\/\s*)|(?:\/\/[^\r\n]*))*\s*)?function|class)(?:\s|(?:(?:\/\*[^(?:\*\/)]*\*\/\s*)|(?:\/\/[^\r\n]*))*)|(?:[_$\w][\w0-9_$]*\s*(?:\/\*[^(?:\*\/)]*\*\/\s*)*\s*\()|(?:\[\s*(?:\/\*[^(?:\*\/)]*\*\/\s*)*\s*(?:(?:['][^']+['])|(?:["][^"]+["]))\s*(?:\/\*[^(?:\*\/)]*\*\/\s*)*\s*\]\())/.test(
				fn.toString()
			)
		);
	}

	/*
	 * Checks if the given string is a valid physics body type.
	 */
	function isPhysicsType(t) {
		if (t == 'd' || t == 's' || t == 'k') return true;
		let abr = t.slice(0, 2);
		return abr == 'dy' || abr == 'st' || abr == 'ki';
	}

	/*
	 * Returns an array with the line length, angle, and number of sides
	 * of a regular polygon, which is used internally to create a Sprite
	 * using line mode.
	 */
	function getRegularPolygon(lineLength, name) {
		let l = lineLength;
		let n = name.toLowerCase();
		if (n == 'triangle') l = [l, -120, 3];
		else if (n == 'square') l = [l, -90, 4];
		else if (n == 'pentagon') l = [l, -72, 5];
		else if (n == 'hexagon') l = [l, -60, 6];
		else if (n == 'septagon') l = [l, -360 / 7, 7];
		else if (n == 'octagon') l = [l, -45, 8];
		else if (n == 'enneagon') l = [l, -40, 9];
		else if (n == 'decagon') l = [l, -36, 10];
		else if (n == 'hendecagon') l = [l, -360 / 11, 11];
		else if (n == 'dodecagon') l = [l, -30, 12];
		if (l == lineLength) throw new Error('Invalid, not a regular polygon: ' + name);
		return l;
	}

	// default color palettes
	$.q5play.palettes = [
		{
			a: 'aqua',
			b: 'black',
			c: 'crimson',
			d: 'darkviolet',
			e: 'peachpuff',
			f: 'olive',
			g: 'green',
			h: 'hotpink',
			i: 'indigo',
			j: 'navy',
			k: 'khaki',
			l: 'lime',
			m: 'magenta',
			n: 'brown',
			o: 'orange',
			p: 'pink',
			q: 'turquoise',
			r: 'red',
			s: 'skyblue',
			t: 'tan',
			u: 'blue',
			v: 'violet',
			w: 'white',
			x: 'gold',
			y: 'yellow',
			z: 'gray'
		}
	];

	function colorPal(c, palette) {
		if (c instanceof Q5.Color) return c;
		if (typeof palette == 'number') {
			palette = $.q5play.palettes[palette];
		}
		palette ??= $.q5play.palettes[0];
		let clr = palette[c];
		if (!clr) return $.color(0, 0, 0, 0);
		return $.color(clr);
	}

	$.EmojiImage = function (emoji, textSize = 50) {
		textSize *= $.q5play.emojiScale;
		let size = textSize * 1.25;
		let g = $.createGraphics(size, size, $.P2D);
		g.textSize(textSize);
		g.textAlign($.CENTER);
		g.textFont(!$.canvas.webgpu ? $.textFont() : $._g.textFont());
		g.text(emoji, size / 2, textSize);

		// same code as img.trim() in q5
		let ctx = g.drawingContext;
		let pd = g._pixelDensity || g._renderer?._pixelDensity || 1;
		let w = g.canvas.width;
		let h = g.canvas.height;
		let data = ctx.getImageData(0, 0, w, h).data;
		let left = w,
			right = 0,
			top = h,
			bottom = 0;

		let i = 3;
		for (let y = 0; y < h; y++) {
			for (let x = 0; x < w; x++) {
				if (data[i] !== 0) {
					if (x < left) left = x;
					if (x > right) right = x;
					if (y < top) top = y;
					if (y > bottom) bottom = y;
				}
				i += 4;
			}
		}
		top = Math.floor(top / pd);
		bottom = Math.floor(bottom / pd);
		left = Math.floor(left / pd);
		right = Math.floor(right / pd);

		let img = g.get(left, top, right - left + 1, bottom - top + 1);
		img.src = emoji;
		img.defaultWidth = img.width;
		img.defaultHeight = img.height;

		g.remove();

		return img;
	};

	$.spriteArt = (txt, scale, palette) => {
		scale ??= 1;
		if (typeof palette == 'number') {
			palette = $.q5play.palettes[palette];
		}
		palette ??= $.q5play.palettes[0];
		let lines = txt; // accepts 2D arrays of characters
		if (typeof txt == 'string') {
			txt = txt.trim();
			txt = txt.replace(/\r*\n\t+/g, '\n'); // trim leading tabs
			txt = txt.replace(/\s+$/g, ''); // trim trailing whitespace
			lines = txt.split('\n');
		}
		let w = 0;
		for (let line of lines) {
			if (line.length > w) w = line.length;
		}
		let h = lines.length;
		let img = $.createImage(w * scale, h * scale);
		img.loadPixels();

		for (let i = 0; i < lines.length; i++) {
			for (let j = 0; j < lines[i].length; j++) {
				for (let sX = 0; sX < scale; sX++) {
					for (let sY = 0; sY < scale; sY++) {
						let c = colorPal(lines[i][j], palette);
						img.set(j * scale + sX, i * scale + sY, c);
					}
				}
			}
		}
		img.updatePixels();
		return img; // return the p5 graphics object
	};

	$.parseTextureAtlas = function (xml) {
		let doc = xml.DOM || (xml instanceof Document ? xml : new DOMParser().parseFromString(xml.text || xml, 'text/xml'));
		let subTextures = doc.querySelectorAll('SubTexture'),
			atlas = {};
		for (let st of subTextures) {
			// remove file extension
			let name = st.getAttribute('name').replace(/\.[^/.]+$/, '');
			atlas[name] = {
				x: Number(st.getAttribute('x')),
				y: Number(st.getAttribute('y')),
				width: Number(st.getAttribute('width')),
				height: Number(st.getAttribute('height'))
			};
		}
		return atlas;
	};

	$.animation = function (ani, dx, dy, dw, dh) {
		// Draw the current frame
		let img = ani[ani._frame];
		if (img !== undefined) {
			if (ani.spriteSheet && !ani.cutFrames) {
				let { x, y, w, h } = img; // image info
				if (!ani._spriteSheetDemo) {
					$.image(ani.spriteSheet, dx, dy, dw || img.defaultWidth || w, dh || img.defaultHeight || h, x, y, w, h);
				} else {
					$.image(
						ani.spriteSheet,
						dx,
						dy,
						dw || ani.spriteSheet.w,
						dh || ani.spriteSheet.h,
						x - ani.spriteSheet.w / 2 + w / 2,
						y - ani.spriteSheet.h / 2 + h / 2
					);
				}
			} else $.image(img, dx, dy, dw, dh);
		} else {
			warn(
				'q5play: "' +
					ani.name +
					'"' +
					' animation not loaded yet or frame ' +
					ani._frame +
					" doesn't exist. Use `await sprite.addAni` to wait for it to finish loading."
			);
		}

		// don't update if paused or no frames
		if (!ani.playing || !ani.length) return;

		ani._cycles++;

		if (ani._cycles % ani.frameDelay == 0) {
			ani._cycles = 0;
			ani.frameChanged = true;

			if ((ani.targetFrame == -1 && ani._frame == ani.lastFrame) || ani._frame == ani.targetFrame) {
				if (ani.endOnFirstFrame) ani._frame = 0;
				if (ani.looping) ani.targetFrame = -1;
				else ani.playing = false;
				if (ani._onComplete) ani._onComplete();
				if (!ani.looping) return;
			}

			// going to target frame up
			if (ani.targetFrame > ani._frame && ani.targetFrame !== -1) {
				ani._frame++;
			}
			// going to target frame down
			else if (ani.targetFrame < ani._frame && ani.targetFrame !== -1) {
				ani._frame--;
			} else if (ani.targetFrame === ani._frame && ani.targetFrame !== -1) {
				ani.playing = false;
			} else if (ani.looping) {
				// advance frame
				// if next frame is too high
				if (ani._frame >= ani.lastFrame) {
					ani._frame = 0;
				} else ani._frame++;
			} else {
				// if next frame is too high
				if (ani._frame < ani.lastFrame) ani._frame++;
			}
		} else {
			ani.frameChanged = false;
		}
	};

	$.delay = (milliseconds) => {
		if (!milliseconds) {
			return new Promise((resolve) => {
				requestAnimationFrame(() => {
					if (!$._removed) resolve();
				});
			});
		}
		// else it wraps setTimeout in a Promise
		return new Promise((resolve) => {
			setTimeout(() => {
				if (!$._removed) resolve();
			}, milliseconds);
		});
	};

	if (window.location) {
		let lh = location.hostname;
		switch (lh) {
			case '':
			case '127.0.0.1':
			case 'localhost':
			case 'q5play.org':
			case 'q5play-web.pages.dev':
			case 'editor.p5js.org':
			case 'codepen.io':
			case 'aug4th.com':
			case 'cdpn.io':
			case 'glitch.com':
			case 'replit.com':
			case 'stackblitz.com':
			case 'jsfiddle.net':
			case 'codevre.com':
			case 'preview.codevre.com':
			case 'preview.codevre.dev':
				break;
			default:
				if (
					/^[\d\.]+$/.test(lh) ||
					lh.endsWith('.lan') ||
					lh.endsWith('.local') ||
					lh.endsWith('stackblitz.io') ||
					lh.endsWith('glitch.me') ||
					lh.endsWith('replit.dev') ||
					lh.endsWith('openprocessing.org') ||
					location.origin.endsWith('preview.p5js.org')
				) {
					break;
				}
				$.q5play.splashScreen();
		}
	}

	let didCreateCanvas = false;

	const q5playCanvas = (rend, args) => {
		$.ctx = $.drawingContext;
		let c = rend.canvas || rend;

		if (using_p5) {
			if (rend.device) $._webgpu = true;
			else if (rend.GL) $._webgl = true;
			else if ($._specifiedRenderer) $._c2d = true;
			else $._webgpu = $._webgpuFallback = true;
		}

		c.tabIndex = 0;
		c.w = args[0];
		c.h = args[1];
		if (c.addEventListener) {
			c.addEventListener('keydown', function (e) {
				if (
					e.key == ' ' ||
					e.key == '/' ||
					e.key == 'ArrowUp' ||
					e.key == 'ArrowDown' ||
					e.key == 'ArrowLeft' ||
					e.key == 'ArrowRight'
				) {
					e.preventDefault();
				}
			});
			c.addEventListener('mouseover', () => {
				$.mouse.isOnCanvas = true;
				$.mouse.isActive = true;
			});
			c.addEventListener('mouseleave', () => {
				$.mouse.isOnCanvas = false;
			});
			c.addEventListener('wheel', (e) => {
				let sd = $.mouse.scrollDelta;
				sd.x = e.deltaX;
				sd.y = e.deltaY;
				if (Math.abs(sd.x) > 1 || Math.abs(sd.y) > 1) {
					$.mouse.scroll++;
				}
			});
			c.addEventListener('touchstart', (e) => e.preventDefault());
			// this stops the right click menu from appearing
			c.addEventListener('contextmenu', (e) => e.preventDefault());
		}
		c.hw = c.w * 0.5;
		c.hh = c.h * 0.5;
		if ($._c2d) {
			$.camera.x = $.camera.ogX = c.hw;
			$.camera.y = $.camera.ogY = c.hh;
		} else {
			$.camera.x = $.camera.ogX = 0;
			$.camera.y = $.camera.ogY = 0;
			if ($._webgpu) {
				let rs = $.q5play._renderStats;
				rs.x = -c.hw + 10;
				rs.y = -c.hh + 20;
			}
		}

		let pointer = window.PointerEvent ? 'pointer' : 'mouse';
		c.addEventListener(pointer + 'down', onpointerdown);
		if (window) {
			window.addEventListener(pointer + 'move', onpointermove);
			window.addEventListener(pointer + 'up', onpointerup);
		}

		didCreateCanvas = true;

		if (using_p5) p5._q5playCompat($);

		return rend;
	};

	const _createCanvas = $.createCanvas;

	$.Canvas = $.createCanvas = function (w, h) {
		let args = [...arguments];

		if (using_p5 && !didCreateCanvas && w == 100 && h == 100) return _createCanvas.call($, ...args);

		// prevent p5 v1 overriding the user's canvas with a new default canvas
		if (didCreateCanvas && w == 100 && h == 100) return;

		if (typeof args[0] == 'string') {
			if (args[0].includes(':')) {
				let ratio = args[0].split(':'),
					rW = Number(ratio[0]),
					rH = Number(ratio[1]),
					w = window.innerWidth,
					h = window.innerWidth * (rH / rW);
				if (h > window.innerHeight) {
					w = window.innerHeight * (rW / rH);
					h = window.innerHeight;
				}
				args[0] = Math.round(w);
				args.splice(1, 0, Math.round(h));
			} else {
				args = [0, 0, ...args];
			}
		}
		if (!args[0]) {
			args[0] = window.innerWidth;
			args[1] = window.innerHeight;
		}
		args[1] ??= args[0];
		args[0] = Math.floor(args[0] / 2) * 2;
		args[1] = Math.floor(args[1] / 2) * 2;

		let rend = _createCanvas.call($, ...args);

		if (rend instanceof Promise) {
			return rend.then((r) => {
				return q5playCanvas(r, args);
			});
		}
		return q5playCanvas(rend, args);
	};

	$.canvas = $.canvas; // for brython

	const _resizeCanvas = $.resizeCanvas;

	$.resizeCanvas = (w, h) => {
		_resizeCanvas.call($, w, h);

		let pd = $.pixelDensity();

		let c = $.canvas;
		c.w = c.width / pd;
		c.h = c.height / pd;
		c.hw = c.w * 0.5;
		c.hh = c.h * 0.5;

		if (c.c2d) {
			$.camera.x = c.hw;
			$.camera.y = c.hh;
		} else {
			$.camera.x = 0;
			$.camera.y = 0;
		}
	};

	const _frameRate = $.frameRate;

	$.frameRate = function (hz) {
		let ret = _frameRate.call($, hz);
		if (hz) $.world._setTimeStep();
		return ret;
	};

	let errMsgs = {
		generic: [
			'Ah! I found an error',
			'Oh no! Something went wrong',
			'Oof! Something went wrong',
			'Houston, we have a problem',
			'Whoops, having trouble here'
		],
		Sprite: {
			constructor: {
				base: "Sorry I'm unable to make a new Sprite",
				0: "What is $0 for? If you're trying to specify the x position of the sprite, please specify the y position as well.",
				1: "If you're trying to specify points for a chain Sprite, please use an array of position arrays.\n$0",
				2: 'Invalid input parameters: $0'
			},
			hw: {
				0: "I can't change the halfWidth of a Sprite directly, change the sprite's width instead."
			},
			hh: {
				1: "I can't change the halfHeight of a Sprite directly, change the sprite's height instead."
			},
			changeAni: `I can't find any animation named "$0".`,
			collide: {
				0: "I can't make that sprite collide with $0. Sprites can only collide with another sprite or a group.",
				1: 'The collision callback has to be a function.',
				2: "You're trying to check for an collision with a sprite or group that doesn't exist!"
			},
			overlap: {
				0: "I can't make that sprite overlap with $0. Sprites can only overlap with another sprite or a group.",
				1: 'The overlap callback has to be a function.',
				2: "You're trying to check for an overlap with a sprite or group that doesn't exist!"
			}
		},
		Ani: {
			constructor: {
				base: "I tried to make a new Ani but couldn't",
				1: 'The name of the animation must be the first input parameter.',
				2: 'Make sure to set the sprite sheet image before adding animations from it.'
			},
			frame: 'Index $0 out of bounds. That means there is no frame $0 in this animation. It only has $1 frames!'
		},
		Group: {
			constructor: {
				base: "Hmm awkward! Well it seems I can't make that new Group you wanted"
			}
		}
	};
	errMsgs.Group.collide = errMsgs.Sprite.collide;
	errMsgs.Group.overlap = errMsgs.Sprite.overlap;

	class FriendlyError extends Error {
		constructor(func, errorNum, e) {
			super();

			if ($.q5play.silent) return;

			if (typeof func != 'string') {
				e = errorNum;
				errorNum = func;
				func = this.stack.match(/\n\s*at ([^\(]*)/)[1];
				func = func.slice(0, -1);
			}
			if (typeof errorNum != 'number') {
				e = errorNum;
				errorNum = undefined;
			}
			if (func.slice(0, 3) == 'new') func = func.slice(4);
			func = func.split('.');
			let className = func[0];
			func = func[1] || 'constructor';

			let ln = this.stack.match(/\/([^p\/][^5][^\/:]*:[^\/:]+):/);
			if (ln) {
				ln = ln[1].split(':');
				ln = ' in ' + ln[0] + ' at line ' + ln[1];
			}
			ln = ' using ' + className + '.' + func + '. ';

			e = e || [];

			let m = errMsgs[className][func];
			let msg;
			if (m.base) msg = m.base + ln;
			else msg = errMsgs.generic[Math.floor(Math.random() * errMsgs.generic.length)] + ln;
			if (errorNum !== undefined) m = m[errorNum];
			if (m) {
				m = m.replace(/\$([0-9]+)/g, (m, n) => {
					return e[n];
				});
				msg += m;
			}

			Q5._friendlyError(msg, func);
		}
	}

	$.allSprites = new $.Group();
	$.world = new World();
	$.camera = $._camera = new Camera();

	$.InputDevice = class {
		constructor() {
			this.holdThreshold = 12;
			this._default = 0;
		}

		/*
		 * Attempt to auto-correct the user's input. Inheriting classes
		 * override this method.
		 */
		_ac(inp) {
			return inp;
		}

		get any() {
			let maxVal = 0;
			const skips = (this._skips ??= new Set(['any', 'holdThreshold', 'id', 'duration', 'pressure', 'x', 'y']));
			for (let k in this) {
				if (skips.has(k)) continue;
				const v = this[k];
				if (typeof v == 'number') {
					if (v != 0 && v <= 1) return v;
					if (v > maxVal) maxVal = v;
				}
			}
			return maxVal;
		}

		presses(inp) {
			inp ??= this._default;
			if (this[inp] === undefined) inp = this._ac(inp);
			return this[inp] == 1 || this[inp] == -3;
		}

		pressing(inp) {
			inp ??= this._default;
			if (this[inp] === undefined) inp = this._ac(inp);
			const v = this[inp];
			return v == -3 ? 1 : v > 0 ? v : 0;
		}

		pressed(inp) {
			return this.released(inp);
		}

		holds(inp) {
			inp ??= this._default;
			if (this[inp] === undefined) inp = this._ac(inp);
			return this[inp] == this.holdThreshold;
		}

		holding(inp) {
			inp ??= this._default;
			if (this[inp] === undefined) inp = this._ac(inp);
			const v = this[inp];
			return v >= this.holdThreshold ? v : 0;
		}

		held(inp) {
			inp ??= this._default;
			if (this[inp] === undefined) inp = this._ac(inp);
			return this[inp] == -2;
		}

		released(inp) {
			inp ??= this._default;
			if (this[inp] === undefined) inp = this._ac(inp);
			return this[inp] <= -1;
		}

		releases(inp) {
			return this.released(inp);
		}
	};

	const Mouse = class extends $.InputDevice {
		constructor() {
			super();
			this._default = 'left';
			this._visible = true;
			this._cursor = 'default';

			this.x = 0;
			this.y = 0;
			this.isOnCanvas = false;
			this.isActive = false;
			this.left = 0;
			this.center = 0;
			this.right = 0;
			this.scroll = 0;
			this.scrollDelta = { x: 0, y: 0 };

			let _this = this;

			// this.x and this.y store the actual position values of the mouse
			this._pos = $.createVector.call($, 0, 0);

			Object.defineProperty(this._pos, 'x', {
				get() {
					return _this.x;
				},
				set(val) {
					_this.x = val;
				}
			});

			Object.defineProperty(this._pos, 'y', {
				get() {
					return _this.y;
				},
				set(val) {
					_this.y = val;
				}
			});

			this.drag = {
				left: 0,
				center: 0,
				right: 0
			};
			this._dragging = {
				left: false,
				center: false,
				right: false
			};
		}

		_ac(inp) {
			inp = inp.toLowerCase();
			if (inp.slice(0, 4) == 'left') inp = 'left';
			else if (inp.slice(0, 5) == 'right') inp = 'right';
			else if (inp.slice(0, 6) == 'middle') inp = 'center';
			return inp;
		}

		_update() {
			let mx = $.mouseX,
				my = $.mouseY;

			if ($._c2d || (using_p5 && ($._webgpuFallback || $._webgl))) {
				mx -= $.halfWidth;
				my -= $.halfHeight;
			}

			const cam = $.camera;
			this.x = mx / cam.zoom + cam._pos.x;
			this.y = my / cam.zoom + cam._pos.y;
		}

		get pos() {
			return { x: this.x, y: this.y };
		}
		get position() {
			return this._pos;
		}

		get cursor() {
			return $.canvas.style.cursor;
		}
		set cursor(val) {
			if (val != this._cursor) {
				$.cursor(val);
				this._cursor = val;
			}
		}

		get visible() {
			return this._visible;
		}
		set visible(val) {
			this._visible = val;
			if (val) $.canvas.style.cursor = 'default';
			else $.canvas.style.cursor = 'none';
		}

		drags(inp) {
			inp ??= this._default;
			return this.drag[inp] == 1;
		}
		dragging(inp) {
			inp ??= this._default;
			const v = this.drag[inp];
			return v > 0 ? v : 0;
		}
		dragged(inp) {
			inp ??= this._default;
			return this.drag[inp] <= -1;
		}

		scrolls() {
			return this.scroll == 1;
		}
		scrolling() {
			return this.scroll > 0 ? this.scroll : 0;
		}
		scrolled() {
			return this.scroll <= -1;
		}
	};

	$.mouse = new Mouse();

	let pressAmt = 0;

	const Pointer = class extends $.InputDevice {
		constructor(e) {
			super();
			this.x = 0;
			this.y = 0;
			this.prev = { x: 0, y: 0 };
			this.delta = { x: 0, y: 0 };
			this.canvasPos = { x: 0, y: 0 };
			this.id = e.pointerId;
			this.type = e.pointerType;
			this.duration = 1;
			this._default = 'press';
			this.press = 0;
			this.holdThreshold = 12;
			this._dragging = false;
			this.drag = 0;
			this.grab = 0;
			this._over = {};
		}

		_update(e) {
			this.prev.x = this.x;
			this.prev.y = this.y;

			let x, y;
			if (e) {
				this.event = e;
				this.pressure = e.pressure ?? 0;

				const c = $.canvas,
					rect = c.getBoundingClientRect(),
					sx = c.scrollWidth / c.w || 1,
					sy = c.scrollHeight / c.h || 1;

				x = (e.clientX - rect.left) / sx;
				y = (e.clientY - rect.top) / sy;

				if ($._webgpu) {
					x -= c.hw;
					y -= c.hh;
				}
				this.canvasPos.x = x;
				this.canvasPos.y = y;
			} else {
				x = this.canvasPos.x;
				y = this.canvasPos.y;
			}

			// Calculate world position based on camera
			const cam = $.camera;
			this.x = x / cam.zoom + cam.x;
			this.y = y / cam.zoom + cam.y;

			this.delta.x = this.x - this.prev.x;
			this.delta.y = this.y - this.prev.y;
		}

		_getSprites() {
			// mock pointer
			if (this.id == Infinity) return [];

			let sprites = $.world.getSpritesAt(this.x, this.y);
			if ($.camera._wasOff) {
				let uiSprites = $.world.getSpritesAt(this.canvasPos.x, this.canvasPos.y, 0, $.allSprites, false);
				if (uiSprites.length) sprites = [...uiSprites, ...sprites];
			}
			this._sprites = sprites;
			return sprites;
		}

		grabs() {
			return this.grab == 1;
		}
		grabbing() {
			const v = this.grab;
			return v > 0 ? v : 0;
		}
		grabbed() {
			return this.grab <= -1;
		}

		overlaps(sprite) {
			return this._over[sprite._uid] == 1;
		}
		overlapping(sprite) {
			const v = this._over[sprite._uid];
			return v > 0 ? v : 0;
		}
		overlapped(sprite) {
			return this._over[sprite._uid] <= -1;
		}
	};

	$.pointers = [];
	$.pointers.overlapTracking = true;
	$.pointers.grabTracking = false;

	let mockPointer = new Pointer({ pointerId: Infinity, pointerType: 'mock' });

	// pointer is a proxy for a mock pointer or pointers[0]
	$.pointer = new Proxy(
		{},
		{
			get(_, prop) {
				if ($.pointers.length) return $.pointers[0][prop];
				else return mockPointer[prop];
			},
			set(_, prop, value) {
				if ($.pointers.length) $.pointers[0][prop] = value;
				else mockPointer[prop] = value;
				return true;
			}
		}
	);

	$._updatePointer = (e) => {
		if (e.type == 'wheel') return;

		let id = e.pointerId ?? $.pointers[0]?.id;

		// backwards compatibility for mouse events
		if (id == undefined) {
			if (e instanceof MouseEvent) id = 0;
			else return;
		}

		let p = $.pointers.find((p) => p.id === id);
		if (!p) {
			p = new Pointer(e);
			$.pointers.push(p);
		}
		p._update(e);

		if (e.type == 'pointerdown' || e.type == 'mousedown') {
			p.press = 1;
		} else if (e.type == 'pointerup' || e.type == 'mouseup') {
			if (p.press >= p.holdThreshold) p.press = -2;
			else if (p.press > 1) p.press = -1;
			else p.press = -3;

			if (p.drag > 0) p.drag = -1;
		} else if (e.type == 'pointermove') {
			p._dragging = e.pressure >= 0.5;
		}
	};

	let onpointerdown = function (e) {
		if (!$._setupDone) return;
		pressAmt++;
		if (!$._isQ5 && $.userStartAudio) $.userStartAudio();

		let btn = e.button == 1 ? 'center' : e.button == 2 ? 'right' : 'left';
		let m = $.mouse;
		m.isActive = true;
		m[btn] = 1;

		if (e.pointerId == undefined || e.pointerId == $.pointers[0]?.id) {
			m._update();
		}
	};

	let onpointermove = function (e) {
		if (!$._setupDone) return;
		let btn = e.button == 1 ? 'center' : e.button == 2 ? 'right' : 'left';
		let m = $.mouse;
		if (m[btn] > 0) m._dragging[btn] = true;

		if (e.pointerId == undefined || e.pointerId == $.pointers[0]?.id) {
			m._update();
		}
	};

	let onpointerup = function (e) {
		if (!$._setupDone || pressAmt <= 0) return;
		pressAmt--;

		let btn = e.button == 1 ? 'center' : e.button == 2 ? 'right' : 'left';
		let m = $.mouse;

		// Logic for durations/states
		if (m[btn] >= m.holdThreshold) m[btn] = -2;
		else if (m[btn] > 1) m[btn] = -1;
		else m[btn] = -3;
		if (m.drag[btn] > 0) m.drag[btn] = -1;
	};

	const KeyBoard = class extends $.InputDevice {
		constructor() {
			super();
			this._default = ' ';

			let keys = [
				' ',
				'alt',
				'arrowUp',
				'arrowDown',
				'arrowLeft',
				'arrowRight',
				'backspace',
				'capsLock',
				'control',
				'enter',
				'meta',
				'shift',
				'tab'
			];
			keys = keys.concat("abcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-=[];,./'".split(''));
			// initializing these props to 0 makes brython happy
			for (let key of keys) {
				this[key] = 0;
			}

			let k = (this._simpleKeyControls = {
				arrowUp: 'up',
				arrowDown: 'down',
				arrowLeft: 'left',
				arrowRight: 'right'
			});

			k.w = k.W = 'up';
			k.s = k.S = 'down';
			k.a = k.A = 'left';
			k.d = k.D = 'right';

			k.i = k.I = 'up2';
			k.k = k.K = 'down2';
			k.j = k.J = 'left2';
			k.l = k.L = 'right2';
		}

		get visible() {
			return this._inp == document.activeElement;
		}
		set visible(v) {
			if (!this._inp) {
				this._inp = Object.assign(document.createElement('input'), {
					type: 'text',
					style: 'position: fixed; height: 0; padding: 0; border: none; opacity: 0.0001; pointer-events: none;'
				});
				document.body.appendChild(this._inp);
			}
			this._visible = v;
			v ? this._inp.focus() : this._inp.blur();
		}

		_ac(inp) {
			if (inp.length != 1) {
				if (!isNaN(inp)) {
					if (inp == 38) return 'arrowUp';
					if (inp == 40) return 'arrowDown';
					if (inp == 37) return 'arrowLeft';
					if (inp == 39) return 'arrowRight';
					if (inp >= 10) {
						throw new Error('Use key names with the keyboard input functions, not keyCode numbers!');
					}
					return inp;
				}
				inp = inp.replaceAll(/[ _-]/g, '');
			}
			inp = inp.toLowerCase();
			if (inp.length != 1) {
				if (inp == 'arrowup') return 'arrowUp';
				if (inp == 'arrowdown') return 'arrowDown';
				if (inp == 'arrowleft') return 'arrowLeft';
				if (inp == 'arrowright') return 'arrowRight';
				if (inp == 'capslock') return 'capsLock';
			}
			return inp;
		}

		_pre(k) {
			if (!this[k] || this[k] < 0) {
				this[k] = 1;
			}
		}

		_rel(k) {
			if (this[k] >= this.holdThreshold) this[k] = -2;
			else if (this[k] > 1) this[k] = -1;
			else this[k] = -3;
		}

		get cmd() {
			return this['meta'];
		}
		get command() {
			return this['meta'];
		}
		get ctrl() {
			return this['control'];
		}
		get space() {
			return this[' '];
		}
		get opt() {
			return this['alt'];
		}
		get option() {
			return this['alt'];
		}
		get win() {
			return this['meta'];
		}
		get windows() {
			return this['meta'];
		}
	};

	$.kb = new KeyBoard();
	$.keyboard = $.kb;

	if (typeof navigator == 'object' && navigator.keyboard) {
		const keyboard = navigator.keyboard;
		if (window == window.top) {
			keyboard.getLayoutMap().then((keyboardLayoutMap) => {
				const key = keyboardLayoutMap.get('KeyW');
				if (key != 'w') $.q5play.standardizeKeyboard = true;
			});
		} else {
			$.q5play.standardizeKeyboard = true;
		}
	} else {
		// Firefox and Safari don't have navigator.keyboard
		// so just make them use key codes
		$.q5play.standardizeKeyboard = true;
	}

	function _getKeyFromCode(e) {
		let code = e.code;
		if (code.length == 4 && code.slice(0, 3) == 'Key') {
			return code[3].toLowerCase();
		}
		return e.key;
	}

	let onkeydown = function (e) {
		let key = e.key;
		if (this.q5play.standardizeKeyboard) {
			key = _getKeyFromCode(e);
		}
		// convert PascalCase key names into camelCase
		// which is more common for JavaScript properties
		if (key.length > 1) {
			key = key[0].toLowerCase() + key.slice(1);
		} else {
			let lower = key.toLowerCase();
			let upper = key.toUpperCase();
			if (lower != upper) {
				if (key != upper) this.kb._pre(upper);
				else this.kb._pre(lower);
			}
		}
		this.kb._pre(key);

		let k = this.kb._simpleKeyControls[key];
		if (k) this.kb._pre(k);
	};

	let onkeyup = function (e) {
		let key = e.key;
		if (this.q5play.standardizeKeyboard) {
			key = _getKeyFromCode(e);
		}
		if (key.length > 1) {
			key = key[0].toLowerCase() + key.slice(1);
		} else {
			let lower = key.toLowerCase();
			let upper = key.toUpperCase();
			if (lower != upper) {
				if (key != upper) this.kb._rel(upper);
				else this.kb._rel(lower);
			}
		}
		this.kb._rel(key);

		let k = this.kb._simpleKeyControls[key];
		if (k) this.kb._rel(k);

		if (e.shiftKey) {
			// if user is pressing shift but released another key
			let k = key.toLowerCase();
			if (this.kb[k] > 0) this.kb._rel(k);
		}
		if (key == 'meta') {
			for (let k in this.kb) {
				if (k.length == 1 && this.kb[k] > 0) {
					this.kb._rel(k);
				}
			}
		}
	};

	if (window) {
		window.addEventListener('keydown', onkeydown.bind($));
		window.addEventListener('keyup', onkeyup.bind($));
	}

	$.Contro = class extends $.InputDevice {
		constructor(gp) {
			super();
			this._default = 'a';
			this.connected = true;

			this.a = 0;
			this.b = 0;
			this.x = 0;
			this.y = 0;
			this.l = 0;
			this.r = 0;
			this.lt = 0;
			this.rt = 0;
			this.select = 0;
			this.start = 0;
			this.lsb = 0;
			this.rsb = 0;
			this.up = 0;
			this.down = 0;
			this.left = 0;
			this.right = 0;

			this.leftStick = {
				x: 0,
				y: 0
			};

			this.rightStick = {
				x: 0,
				y: 0
			};

			this.leftTrigger = 0;

			this.rightTrigger = 0;

			this.buttonMapping = {
				a: 0,
				b: 1,
				x: 2,
				y: 3,
				l: 4,
				r: 5,
				lt: 6,
				rt: 7,
				select: 8,
				start: 9,
				lsb: 10,
				rsb: 11,
				up: 12,
				down: 13,
				left: 14,
				right: 15,
				home: 16,
				capture: 17,
				lsl: 18,
				lsr: 19,
				rsl: 20,
				rsr: 21
			};

			this.axeMapping = {
				leftStick: {
					x: 0,
					y: 1
				},
				rightStick: {
					x: 2,
					y: 3
				},
				leftTrigger: 4,
				rightTrigger: 5
			};

			this.isMock = false;

			if (typeof gp != 'string') {
				this.gamepad = gp;
				this.id = gp.id;
			} else {
				this.gamepad = {};
				this.id = gp;
				this.isMock = true;
			}

			this._axeTriggers = this.gamepad.axes && this.gamepad.axes[this.axeMapping.leftTrigger] !== undefined;

			this.hasAnalogTriggers = this._axeTriggers || undefined;

			this.isNintendo = false;

			// corrects button mapping for GuliKit KingKong 2 Pro controllers
			// which have a Nintendo Switch style button layout
			// https://www.aliexpress.com/item/1005003624801819.html
			if (this.id.includes('Joy-Con') || this.id.includes('Nintendo') || this.id.includes('GuliKit')) {
				this.buttonMapping.a = 1;
				this.buttonMapping.b = 0;
				this.buttonMapping.x = 3;
				this.buttonMapping.y = 2;
				this.isNintendo = true;
			}
		}

		_ac(inp) {
			inp = inp.toLowerCase();
			if (inp == 'lb') inp = 'l';
			else if (inp == 'rb') inp = 'r';
			else if (inp == 'leftstickbutton') inp = 'lsb';
			else if (inp == 'rightstickbutton') inp = 'rsb';
			return inp;
		}

		_update() {
			if (this.isMock) return;

			this.gamepad = navigator.getGamepads()[this.gamepad.index];
			if (!this.gamepad?.connected) return;

			let pad = this.gamepad;

			// buttons
			for (let name in this.buttonMapping) {
				let idx = this.buttonMapping[name];
				let b = pad.buttons[idx];
				if (!b) continue;
				if (b.pressed) this[name]++;
				else this[name] = this[name] > 0 ? -1 : 0;
			}

			// sticks
			this.leftStick.x = pad.axes[this.axeMapping.leftStick.x];
			this.leftStick.y = pad.axes[this.axeMapping.leftStick.y];

			this.rightStick.x = pad.axes[this.axeMapping.rightStick.x];
			this.rightStick.y = pad.axes[this.axeMapping.rightStick.y];

			// triggers
			if (this._axeTriggers) {
				this.leftTrigger = pad.axes[this.axeMapping.leftTrigger];
				this.rightTrigger = pad.axes[this.axeMapping.rightTrigger];
			} else {
				this.leftTrigger = pad.buttons[this.buttonMapping.lt].value;
				this.rightTrigger = pad.buttons[this.buttonMapping.rt].value;

				// only needs to be checked once
				if (this.hasAnalogTriggers === undefined && (this.leftTrigger || this.rightTrigger)) {
					this.hasAnalogTriggers = !Number.isInteger(this.leftTrigger) || !Number.isInteger(this.rightTrigger);
				}
			}
			return true; // update completed
		}

		_reset() {
			for (let name in this.buttonMapping) {
				this[name] = 0;
			}
			this.leftStick.x = 0;
			this.leftStick.y = 0;
			this.rightStick.x = 0;
			this.rightStick.y = 0;
			this.leftTrigger = 0;
			this.rightTrigger = 0;
		}
		// aliases for playstation face buttons
		get cross() {
			return this.a;
		}
		get circle() {
			return this.b;
		}
		get square() {
			return this.x;
		}
		get triangle() {
			return this.y;
		}

		get ls() {
			return this.leftStick;
		}

		get rs() {
			return this.rightStick;
		}

		get lb() {
			return this.l;
		}

		get rb() {
			return this.r;
		}

		get l1() {
			return this.l;
		}

		get r1() {
			return this.r;
		}

		get zl() {
			return this.lt;
		}

		get zr() {
			return this.rt;
		}

		get l2() {
			return this.leftTrigger;
		}

		get r2() {
			return this.rightTrigger;
		}

		get leftStickButton() {
			return this.lsb;
		}

		get rightStickButton() {
			return this.rsb;
		}

		get l3() {
			return this.lsb;
		}

		get r3() {
			return this.rsb;
		}

		get leftSideLeft() {
			return this.lsl;
		}

		get leftSideRight() {
			return this.lsr;
		}

		get rightSideLeft() {
			return this.rsl;
		}

		get rightSideRight() {
			return this.rsr;
		}
	};

	const Contros = class extends Array {
		constructor() {
			super();
			if (window) {
				window.addEventListener('gamepadconnected', (e) => {
					this._onConnect(e.gamepad);
				});
				window.addEventListener('gamepaddisconnected', (e) => {
					this._onDisconnect(e.gamepad);
				});
			}

			// test if the browser supports the HTML5 Gamepad API
			// all modern browsers do, this is really just to prevent
			// q5play's Jest tests from failing
			if (typeof navigator != 'object' || !navigator.getGamepads) return;

			// if the page was not reloaded, but q5play sketch was,
			// then gamepads could be already connected
			// so they need to be added as Contro objects
			let gps = navigator.getGamepads();
			for (let gp of gps) {
				if (gp) this._onConnect(gp);
			}
		}

		swap(indexA, indexB) {
			let tmp = this[indexA];
			this[indexA] = this[indexB];
			this[indexB] = tmp;
			if (indexA == 0 || indexB == 0) {
				$.contro = this[0];
				if (using_p5 && $._isGlobal) {
					window.contro = this[0];
				}
			}
		}

		remove(index) {
			this[index] = null;
		}

		onConnect(gamepad) {
			return true;
		}

		onDisconnect(gamepad) {
			return false;
		}

		onChange(index) {}

		_onConnect(gp) {
			if (!gp) return;
			for (let i = 0; i < this.length; i++) {
				if (gp.index == this[i]?.gamepad?.index) {
					this[i].connected = true;
					log('contros[' + i + '] reconnected: ' + gp.id);
					return;
				}
			}
			log(gp);
			if (this.onConnect(gp)) {
				let c = new $.Contro(gp);

				// get the index of the next available slot
				let index = 0;
				for (let i = 0; i <= this.length; i++) {
					if (!this[i]) {
						index = i;
						break;
					}
				}
				this[index] = c;
				log('contros[' + index + '] connected: ' + gp.id);
				if (index == 0) {
					$.contro = c;
					if ($._isGlobal) window.contro = c;
				}
				this.onChange(index);
			}
		}

		_onDisconnect(gp) {
			if (!gp) return;
			for (let i = 0; i < this.length; i++) {
				if (this[i]?.gamepad?.index === gp.index) {
					this[i].connected = false;
					log('contros[' + i + '] disconnected: ' + gp.id);
					if (this.onDisconnect(gp)) {
						this.remove(i);
						this.onChange(i);
					} else this[i]._reset();
					return;
				}
			}
		}

		/*
		 * Updates the state of all controllers.
		 */
		_update() {
			for (let c of this) {
				if (c?.connected) c._update();
			}
		}
	};

	$.contros = new Contros();
	$.controllers = $.contros;

	$.contro = new $.Contro('mock0');

	$.getFPS ??= () => $.q5play._fps;

	let fpsHistory = new Array(180).fill(60),
		fpsPos = 0,
		fpsMin = 60,
		fpsMax = 240;
	let statsColor = $._q5 ? $.color('lime') : 'lime';

	$.renderStats = () => {
		let rs = $.q5play._renderStats;

		let fps = $.frameRate();
		if (fps > 55) fps = $.getFPS();

		// Update FPS history using circular buffer
		fpsHistory[fpsPos] = fps;
		fpsPos = (fpsPos + 1) % fpsHistory.length;

		// Update stats every 30 frames
		if ($.frameCount % 30 == 1) {
			let min = Infinity,
				max = 0,
				sum = 0;
			for (let fps of fpsHistory) {
				min = Math.min(min, fps);
				max = Math.max(max, fps);
				sum += fps;
			}
			$.q5play.fpsMin = Math.round(min);
			$.q5play.fpsMax = Math.round(max);
			$.q5play.fpsAvg = Math.round(sum / fpsHistory.length);

			fpsMin = Math.floor(min / 20) * 20;
			fpsMax = Math.ceil(max / 20) * 20;
		}

		// Update stats every 10 frames
		if ($.frameCount % 10 == 1) {
			// Calculate min FPS from last 10 frames
			let recentMin = Infinity;
			for (let i = 0; i < 10; i++) {
				const idx = (fpsPos - i + fpsHistory.length) % fpsHistory.length;
				recentMin = Math.min(recentMin, fpsHistory[idx]);
			}

			// Update color based on recent performance
			statsColor = recentMin > 55 ? $.color('lime') : recentMin > 25 ? $.color('orange') : $.color('red');
		}

		// Draw background and stats
		$.push();
		$.fill(0, 0, 0, $._colorFormat / 2);
		$.rectMode($.CORNER);
		$.rect(rs.x, rs.y, rs.chartWidth + 30, rs.gap * 3 + rs.chartHeight);

		$.fill(statsColor);
		$.textAlign($.LEFT, $.TOP);
		$.textSize(rs.fontSize);
		if (rs.font) $.textFont(rs.font);

		let x = rs.x + 6,
			y = rs.y + 2;
		$.text('q5play v' + $.q5play.version, x, y);
		$.text('sprites ' + $.q5play.spritesDrawn, x, y + rs.gap);

		// Draw chart
		const chartX = x + 25;
		const chartY = y + rs.gap * 2;
		const range = fpsMax - fpsMin;

		// Draw axis labels
		$.textAlign($.RIGHT);
		$.textSize(rs.fontSize * 0.8);
		$.text(fpsMax, chartX - 5, chartY);
		$.text('FPS', chartX - 5, chartY + rs.chartHeight / 2);
		$.text(fpsMin, chartX - 5, chartY + rs.chartHeight);

		// Plot FPS line
		$.noFill();
		$.stroke(statsColor);
		$.strokeWeight(1.1);
		$.beginShape();
		const len = fpsHistory.length;
		const startIdx = fpsPos % len;

		for (let i = 0; i < len; i++) {
			const idx = (startIdx + i) % len;
			const px = chartX + (i * rs.chartWidth) / len;
			const py = chartY + rs.chartHeight - ((fpsHistory[idx] - fpsMin) * rs.chartHeight) / range;
			$.vertex(px, py);
		}
		$.endShape();

		$.pop();
	};

	function transformPoint(xf, v) {
		let x = xf.p.x + xf.q.c * v.x - xf.q.s * v.y,
			y = xf.p.y + xf.q.s * v.x + xf.q.c * v.y;
		v.x = x;
		v.y = y;
	}

	let drawCmds = new DebugDrawCommandBuffer(),
		jointStack = [],
		shapeStack = [];
	$.world._drawCmds = drawCmds;

	const colorMax = $._colorFormat,
		debugGreen = $._q5 ? $.color(0, colorMax, 0, colorMax * 0.9) : '#0f0e',
		debugGreenFill = $._q5 ? $.color(0, colorMax, 0, colorMax * 0.1) : '#0f02',
		debugYellow = $._q5 ? $.color(colorMax, colorMax, 0, colorMax * 0.9) : '#ff0e',
		debugYellowFill = $._q5 ? $.color(colorMax, colorMax, 0, colorMax * 0.1) : '#ff02';

	// polyfills for q5 WebGPU high efficiency style changing functions
	if ($._c2d || $._webgpuFallback) {
		$._getFillIdx = () => $._fill;
		$._setFillIdx = (v) => ($._fill = v);
		$._getStrokeIdx = () => $._stroke;
		$._setStrokeIdx = (v) => ($._stroke = v);
		$._getStrokeWeight = () => [$._strokeWeight];
		$._setStrokeWeight = (v) => ($.ctx.lineWidth = $._strokeWeight = v[0]);
	}

	$._q5playDraw = () => {
		$.scale(meterSize);

		let ta = $.textAlign(),
			ts = $.textSize();
		$.textAlign($.CENTER, $.CENTER);

		let ogFill = $._getFillIdx(),
			ogStroke = $._getStrokeIdx(),
			strokeChanged = false,
			strokeWeightChanged = false;

		let swData = $._getStrokeWeight();
		let ogSW = [...swData];
		// if using q5 or p5's P2D mode
		// (in p5's WebGL and WebGPU modes, stroke weight doesn't scale)
		if ($._q5 || $._c2d || $._webgpuFallback) {
			for (let i = 0; i < swData.length; i++) {
				swData[i] /= meterSize;
			}
		}
		$._setStrokeWeight(swData);

		for (const data of jointStack) {
			if (data.length == 4) $.point(data[0], data[1]);
			else $.line(data[0], data[1], data[4], data[5]);
		}

		shapeStack.sort((a, b) => {
			const layerDiff = a.sprite._layer - b.sprite._layer;
			if (layerDiff !== 0) return layerDiff;
			// always draw sensors first, then colliders on top
			return b.isSensor - a.isSensor;
		});

		let v = { x: 0, y: 0 };
		let xf = {
			p: { x: 0, y: 0 },
			q: { s: 0, c: 1 }
		};
		let rr;

		for (let cmd of shapeStack) {
			const s = cmd.sprite,
				isSensor = cmd.isSensor,
				isFirstShape = cmd.isFirstShape,
				drawNormally = !s.debug || (!isSensor && !s._hasImagery && !s._userDefinedDraw);

			s._cameraActiveWhenDrawn = true;

			if (drawNormally) {
				$.fill(s.fill);
				if (s.stroke) {
					$.stroke(s.stroke);
					strokeChanged = true;
				} else if (strokeChanged) {
					$._setStrokeIdx(ogStroke);
					strokeChanged = false;
				}
				if (s._strokeWeight != undefined) {
					$._setStrokeWeight(s._strokeWeightData);
					strokeWeightChanged = true;
				} else if (strokeWeightChanged) {
					$._setStrokeWeight(swData);
					strokeWeightChanged = false;
				}
			} else {
				$.fill(isSensor ? debugYellowFill : debugGreenFill);
				$.stroke(isSensor ? debugYellow : debugGreen);
				strokeChanged = true;
			}

			xf.p.x = cmd.data[0];
			xf.p.y = cmd.data[1];
			xf.q.s = cmd.data[2];
			xf.q.c = cmd.data[3];

			if (cmd.data.length >= 4) rr = cmd.data[4];
			else rr = 0;

			if (cmd.type == 0) {
				$.line(cmd.data[0], cmd.data[1], cmd.data[2], cmd.data[3]);
			}
			// draw a polygon
			else if (cmd.type == 1) {
				if (rr > 0) {
					$._setStrokeIdx($._getFillIdx());
					$.strokeWeight(rr * 2);
					$.strokeJoin('round');
				} else {
					$.strokeJoin('miter');
				}
				$.beginShape();
				let len = 5 + cmd.vertexCount * 2;
				for (let i = 5; i < len; i += 2) {
					v.x = cmd.data[i];
					v.y = cmd.data[i + 1];
					transformPoint(xf, v);
					$.vertex(v.x, v.y);
				}
				$.endShape($.CLOSE);
				if (rr > 0) {
					$._setStrokeWeight(swData);
					$._setStrokeIdx(ogStroke);
				}
			}
			// draw a circle
			else if (cmd.type == 3) {
				$.circle(cmd.data[0], cmd.data[1], cmd.data[4] * 2);
			}
			// draw a capsule
			else if (cmd.type == 4) {
				if ($.capsule) {
					$.capsule(cmd.data[0], cmd.data[1], cmd.data[2], cmd.data[3], cmd.data[4]);
				} else {
					$.strokeJoin('round');
					$.strokeWeight(cmd.data[4] * 2);
					$.line(cmd.data[0], cmd.data[1], cmd.data[2], cmd.data[3]);
					$._setStrokeWeight(swData);
				}
			}
			// draw a line segment
			else if (cmd.type == 5) {
				$.line(cmd.data[0], cmd.data[1], cmd.data[2], cmd.data[3]);
			}

			if (isFirstShape) {
				$.q5play.spritesDrawn++;
			}
			// draw a triangle at the shape's center to indicate rotation
			if (s.debug && cmd.type < 5 && !s._hasCapsuleChain) {
				$.fill(isSensor ? debugYellow : debugGreen);
				$._doFill();
				$.noStroke();
				if (isFirstShape || isSensor) {
					if (cmd.type != 4) {
						$.beginShape();
						let a = 0.05,
							b = 0.03;
						let tri = [-b, -b, -b, b, a, 0];
						for (let i = 0; i < 6; i += 2) {
							v.x = tri[i];
							v.y = tri[i + 1];
							transformPoint(xf, v);
							$.vertex(v.x, v.y);
						}
						$.endShape($.CLOSE);
					} else {
						let x = (cmd.data[0] + cmd.data[2]) / 2,
							y = (cmd.data[1] + cmd.data[3]) / 2;
						$.circle(x, y, 0.05);
					}
				} else {
					$.circle(cmd.data[0], cmd.data[1], 0.03);
				}
				$._doStroke();
			}

			if (drawNormally && !isSensor && s.text !== undefined) {
				$.fill(s._textFill);
				if (s._textStrokeWeight) {
					$.strokeWeight(s._textStrokeWeight);
					strokeWeightChanged = true;
				}
				if (s._textStroke) {
					$.stroke(s._textStroke);
					strokeChanged = true;
				} else $.noStroke();

				$.textSize(s._textSize / meterSize);
				$.text(s.text, cmd.data[0], cmd.data[1]);

				$._doStroke();
			}
		}

		drawCmds.ClearCommands();
		$.resetMatrix();
		$._setFillIdx(ogFill);
		$._setStrokeIdx(ogStroke);
		$._setStrokeWeight(ogSW);
		if (ta) $.textAlign(ta.horizontal, ta.vertical);
		if (ts) $.textSize(ts);
	};

	// p5 won't run the draw loop unless a draw function is defined
	if (using_p5) window.draw ??= () => {};

	// prettier-ignore
	let q5playGlobals = ['q5play','Box2D','Canvas','createCanvas','DYN','DYNAMIC','STA','STATIC','KIN','KINEMATIC','Sprite','Group','allSprites','Ani','Anis','Visual','Visuals','Joint','GlueJoint','DistanceJoint','WheelJoint','HingeJoint','SliderJoint','GrabberJoint','world','camera','kb','keyboard','mouse','contro','contros','controllers','pointer','pointers','spriteArt','EmojiImage','getFPS','animation','parseTextureAtlas','delay'];

	// manually propagate q5play stuff to the global window object
	if ($._isGlobal) {
		for (let p of q5playGlobals) {
			Object.defineProperty(window, p, {
				value: $[p],
				configurable: true,
				writable: false,
				enumerable: true
			});
		}
	}

	// used by q5-lang.js
	if ($._privateClasses) {
		// prettier-ignore
		Object.assign($._privateClasses, { Q5Play, Shape, Collider, Sensor, CastInfo, World, Camera, Contros, Mouse, Pointer, KeyBoard });
	}
}

// called once after setup
function q5playPostSetup() {
	const $ = this;

	if ($._isGlobal && window.update) $.update = window.update;

	$.update ??= $.clear;

	$._setupDone = true;
}

// called before each draw function call
function q5playUpdate() {
	const $ = this;

	$.q5play.spritesDrawn = 0;

	$.contros._update();

	const m = $.mouse;
	if (m.scroll < 0) m.scroll = 0;
	if (m.scrollDelta.x == 0 && m.scrollDelta.y == 0) {
		m.scroll = m.scroll == 1 ? -3 : m.scroll > 0 ? -1 : 0;
	}

	if ($.pointers.overlapTracking) {
		for (let p of $.pointers) {
			let sprites = p._getSprites();

			if (!sprites.length && p.grab <= 0) m.cursor = 'default';

			const s = sprites[0];

			if ($.pointers.grabTracking) {
				if (p.press == 1 || p.drag == 1) {
					if (s?.grabbable) {
						p.grabber ??= new $.GrabberJoint(p, s);
						m.cursor = 'grabbing';
					}
				}

				if (p.grabber) {
					p.grabber.target = p;
					p.grab++;

					if (p.released()) {
						if (!p.grabber.deleted) p.grabber.delete();
						p.grabber = null;
						p.grab = p.press;
						m.cursor = 'default';
					}
				} else if (p.grab < 0) p.grab = 0;
			}

			if (s) p._over[s._uid] ??= 0;

			for (let uid in p._over) {
				let v = p._over[uid];
				if (s?._uid == uid) v++;
				else if (v > 0) v = -1;
				else if (v < 0) {
					delete p._over[uid];
					continue;
				}
				p._over[uid] = v;
			}

			if (p.grab <= 0) {
				if (s?._grabbable) m.cursor = 'grab';
				else m.cursor = 'default';
			}
		}
	}

	if ($.kb.meta) {
		if ($.kb.presses('b')) $.allSprites.debug = true;
		else if ($.kb.released('b')) {
			$.allSprites.debug = false;
		}
	}

	$.update();

	if ($.allSprites._autoUpdate) {
		$.allSprites.update();
	}
	$.allSprites._autoUpdate ??= true;

	if ($.world.autoStep && $.world.timeScale > 0) {
		$.world.physicsUpdate();
	}
	$.world.autoStep ??= true;

	// TODO: cull with shape casting
	if ($.allSprites.autoCull) {
		$.allSprites.cull(10000);
	}
	$.allSprites.autoCull ??= true;
}

// called after each draw function call
function q5playPostDraw() {
	const $ = this;

	$.q5play._inPostDraw = true;

	const m = $.mouse,
		cam = $.camera;

	if (cam.__pos.x != 0 || cam.__pos.y != 0 || cam._zoom != 1) {
		cam.on();
	}

	if ($.allSprites._autoDraw) {
		$.allSprites.draw();
		$._q5playDraw();
	}
	$.allSprites._autoDraw ??= true;

	if (cam.isActive) cam.off();

	for (let s of $.allSprites) {
		s.autoDraw ??= true;
		s.autoUpdate ??= true;
	}

	if ($.q5play.renderStats) $.renderStats();

	m.scrollDelta.x = 0;
	m.scrollDelta.y = 0;

	for (let btn of ['left', 'center', 'right']) {
		if (m[btn] < 0) m[btn] = 0;
		else if (m[btn] > 0) m[btn]++;

		if (m._dragging[btn]) {
			m.drag[btn]++;
			m._dragging[btn] = false;
		} else if (m.drag[btn] < 0) {
			m.drag[btn] = 0;
		}
	}

	for (let p of $.pointers) {
		p.duration++;
		if (p.press > 0 && p.pressure >= 0.5) {
			p.press++;
			if (p._dragging) p.drag++;
		}
		p._dragging = false;
		if (p.press < 0) p.press = 0;
		if (p.drag < 0) p.drag = 0;
	}

	for (let k in $.kb) {
		if (k == 'holdThreshold') continue;
		if ($.kb[k] < 0) $.kb[k] = 0;
		else if ($.kb[k] > 0) $.kb[k]++;
	}

	$.q5play._inPostDraw = false;
}

function q5playRemove() {
	this._removed = true;
	this.world?.delete();
}

// #region image outline colliders

function outlineLib() {
	const MAX_POLY_VERTS = 8; // Box2D limit
	const EPS = 1e-7; // cross product tolerance
	// contours smaller than this (pixels²) are noise
	const MIN_RING_AREA = 0.75;
	// Visvalingam–Whyatt triangle area (pixels²) below which a vertex is never worth keeping
	const MIN_DETAIL = 0.1;
	// A shape with fewer than MAX_POLY_VERTS vertices takes back simplified-away
	// outline points that stick out past it (while staying convex), if a point adds
	// at least this fraction of the part's area...
	const REFINE_MIN_GAIN = 0.001;
	// ...and sticks out at least this far (pixels), the least the physics engine keeps
	const REFINE_MIN_DEVIATION = 0.5;

	// the most shapes made for one connected opaque part of an image
	const MAX_SHAPES = 24;
	// parts longer than this (pixels) are shrunk to about SAMPLE_SIZE to find their shape count
	const SHRINK_ABOVE = 512;
	const SAMPLE_SIZE = 256;
	// shrunk parts are scored a bit off, so they're held to a slightly higher coverage
	const SHRUNK_COVERAGE_MARGIN = 0.01;
	// Past the minimum coverage, a shape is only added if it adds at least this much
	// coverage (checked LOOKAHEAD shapes ahead), and never past the target
	const MIN_GAIN = 0.03;
	const LOOKAHEAD = 2;
	// small parts also need a shape to add this many pixels, or it only fits image pixels
	const MIN_GAIN_PIXELS = 2;
	// parts with fewer opaque pixels than this just get their convex hull
	const MIN_SPLIT_AREA = 36;

	const cross = (ax, ay, bx, by, cx, cy) => (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);

	function ringArea(ring) {
		let a = 0;
		for (let i = 0, n = ring.length; i < n; i++) {
			const p = ring[i],
				q = ring[(i + 1) % n];
			a += p.x * q.y - q.x * p.y;
		}
		return a * 0.5;
	}

	function pointInRing(x, y, ring) {
		let inside = false;
		for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
			const a = ring[i],
				b = ring[j];
			if (a.y > y != b.y > y && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
		}
		return inside;
	}

	function sharpenCorners(ring) {
		const n = ring.length;
		if (n < 6) return ring;
		const near = (a, b) => Math.abs(a - b) < 1e-6;
		const used = new Array(n).fill(false);
		const rep = new Array(n).fill(null);
		const horiz = (a, b) => near(a.y, b.y) && !near(a.x, b.x);
		const vert = (a, b) => near(a.x, b.x) && !near(a.y, b.y);
		const dot = (ax, ay, bx, by) => ax * bx + ay * by;

		for (let i = 0; i < n; i++) {
			const ix = (k) => (((i + k) % n) + n) % n;
			const o = ring[ix(-1)],
				p = ring[i],
				q = ring[ix(1)],
				r = ring[ix(2)];

			{
				const a = ring[ix(-2)],
					m = ring[ix(-1)],
					b = ring[ix(0)];
				const s0 = ring[ix(-3)],
					s1 = ring[ix(1)];
				if (
					!used[ix(-2)] &&
					!used[ix(-1)] &&
					!used[ix(0)] &&
					near(Math.abs(a.x - m.x), 0.5) &&
					near(Math.abs(a.y - m.y), 0.5) &&
					near(Math.abs(b.x - m.x), 0.5) &&
					near(Math.abs(b.y - m.y), 0.5)
				) {
					let c1, c2;
					if (near(a.x, b.x) && !near(a.y, b.y) && horiz(s0, a) && horiz(b, s1)) {
						if (dot(s0.x - a.x, 0, a.x - m.x, 0) > 0 && dot(s1.x - b.x, 0, b.x - m.x, 0) > 0) {
							c1 = { x: m.x, y: a.y };
							c2 = { x: m.x, y: b.y };
						}
					} else if (near(a.y, b.y) && !near(a.x, b.x) && vert(s0, a) && vert(b, s1)) {
						if (dot(0, s0.y - a.y, 0, a.y - m.y) > 0 && dot(0, s1.y - b.y, 0, b.y - m.y) > 0) {
							c1 = { x: a.x, y: m.y };
							c2 = { x: b.x, y: m.y };
						}
					}
					if (c1) {
						used[ix(-2)] = used[ix(-1)] = used[ix(0)] = true;
						rep[ix(-2)] = [c1];
						rep[ix(-1)] = [c2];
						rep[ix(0)] = [];
						continue;
					}
				}
			}

			if (used[i] || used[ix(1)]) continue;
			if (!near(Math.abs(q.x - p.x), 0.5) || !near(Math.abs(q.y - p.y), 0.5)) continue;
			let c;
			if (horiz(o, p) && vert(q, r)) c = { x: q.x, y: p.y };
			else if (vert(o, p) && horiz(q, r)) c = { x: p.x, y: q.y };
			else continue;
			if (dot(c.x - p.x, c.y - p.y, p.x - o.x, p.y - o.y) <= 0) continue;
			if (dot(q.x - c.x, q.y - c.y, r.x - q.x, r.y - q.y) <= 0) continue;
			used[i] = used[ix(1)] = true;
			rep[i] = [c];
			rep[ix(1)] = [];
		}

		const out = [];
		for (let i = 0; i < n; i++) {
			if (rep[i]) out.push(...rep[i]);
			else out.push(ring[i]);
		}
		return out.length >= 3 ? out : ring;
	}

	function traceImageOutlines(data, w, h, threshold = 0.5) {
		const W = w + 2,
			H = h + 2;
		const v = new Float32Array(W * H);
		for (let y = 0; y < h; y++) {
			let src = y * w,
				dst = (y + 1) * W + 1;
			for (let x = 0; x < w; x++, src++, dst++) v[dst] = data[src] / 255;
		}

		const numEdges = 2 * W * H;
		const link = new Int32Array(numEdges).fill(-1);
		const hasLink = new Uint8Array(numEdges);

		for (let cy = 0; cy < H - 1; cy++) {
			for (let cx = 0; cx < W - 1; cx++) {
				const i = cy * W + cx;
				const a = v[i],
					b = v[i + 1],
					c = v[i + W + 1],
					d = v[i + W];
				const s0 = a >= threshold,
					s1 = b >= threshold,
					s2 = c >= threshold,
					s3 = d >= threshold;
				if (s0 == s1 && s1 == s2 && s2 == s3) continue;

				const s = [s0, s1, s2, s3];
				const ids = [2 * i, 2 * (i + 1) + 1, 2 * (i + W), 2 * i + 1];
				const all = [];
				for (let k = 0; k < 4; k++) {
					const p = s[k],
						q = s[(k + 1) & 3];
					if (p != q) all.push({ id: ids[k], enter: q });
				}
				if (all.length == 2) {
					const e = all[0].enter ? all[0] : all[1];
					const x = all[0].enter ? all[1] : all[0];
					link[x.id] = e.id;
					hasLink[x.id] = 1;
				} else {
					const connected = (a + b + c + d) * 0.25 >= threshold;
					for (let j = 0; j < 4; j++) {
						if (!all[j].enter) continue;
						const partner = connected ? all[(j + 3) & 3] : all[(j + 1) & 3];
						link[partner.id] = all[j].id;
						hasLink[partner.id] = 1;
					}
				}
			}
		}

		const edgePoint = (id) => {
			const o = id & 1,
				k = id >> 1;
			const gx = k % W,
				gy = (k / W) | 0;
			const gx2 = o ? gx : gx + 1,
				gy2 = o ? gy + 1 : gy;
			const va = v[gy * W + gx],
				vb = v[gy2 * W + gx2];
			const t = (threshold - va) / (vb - va);
			return { x: gx + t * (gx2 - gx) - 0.5, y: gy + t * (gy2 - gy) - 0.5 };
		};

		const rings = [];
		for (let startID = 0; startID < numEdges; startID++) {
			if (!hasLink[startID]) continue;
			let ring = [];
			let id = startID;
			while (id >= 0 && hasLink[id]) {
				hasLink[id] = 0;
				const next = link[id];
				const p = edgePoint(id);
				const last = ring[ring.length - 1];
				if (!last || Math.abs(last.x - p.x) > 1e-9 || Math.abs(last.y - p.y) > 1e-9) ring.push(p);
				id = next;
			}
			while (
				ring.length > 1 &&
				Math.abs(ring[0].x - ring.at(-1).x) <= 1e-9 &&
				Math.abs(ring[0].y - ring.at(-1).y) <= 1e-9
			) {
				ring.pop();
			}
			if (ring.length < 3) continue;
			ring = sharpenCorners(ring);
			if (Math.abs(ringArea(ring)) < MIN_RING_AREA) continue;
			rings.push(ring);
		}
		return rings;
	}

	class OutlineMinHeap {
		constructor(capacity = 2048) {
			this.k = new Float64Array(capacity);
			this.i = new Int32Array(capacity);
			this.v = new Int32Array(capacity);
			this._size = 0;
		}
		get size() {
			return this._size;
		}
		clear() {
			this._size = 0;
		}
		ensureCapacity(cap) {
			if (cap > this.k.length) {
				const newCap = Math.max(cap, this.k.length * 2);
				const nk = new Float64Array(newCap);
				const ni = new Int32Array(newCap);
				const nv = new Int32Array(newCap);
				nk.set(this.k);
				ni.set(this.i);
				nv.set(this.v);
				this.k = nk;
				this.i = ni;
				this.v = nv;
			}
		}
		push(key, idx, ver) {
			this.ensureCapacity(this._size + 1);
			const { k, i, v } = this;
			let n = this._size++;
			while (n > 0) {
				const p = (n - 1) >> 1;
				if (k[p] <= key) break;
				k[n] = k[p];
				i[n] = i[p];
				v[n] = v[p];
				n = p;
			}
			k[n] = key;
			i[n] = idx;
			v[n] = ver;
		}
		popInto(out) {
			const { k, i, v } = this;
			out.key = k[0];
			out.idx = i[0];
			out.ver = v[0];

			const len = --this._size;
			if (len === 0) return out;

			const key = k[len],
				idx = i[len],
				ver = v[len];

			let n = 0;
			while (true) {
				let c = (n << 1) + 1;
				if (c >= len) break;
				if (c + 1 < len && k[c + 1] < k[c]) c++;
				if (k[c] >= key) break;
				k[n] = k[c];
				i[n] = i[c];
				v[n] = v[c];
				n = c;
			}
			k[n] = key;
			i[n] = idx;
			v[n] = ver;
			return out;
		}
	}

	function visvalingamOrder(rings) {
		const areas = rings.map(ringArea);
		const parent = new Array(rings.length).fill(-1);
		const keep = new Array(rings.length).fill(true);
		for (let r = 0; r < rings.length; r++) {
			if (areas[r] > 0) continue;
			const pt = rings[r][0];
			let best = -1;
			for (let o = 0; o < rings.length; o++) {
				if (areas[o] <= 0 || (best >= 0 && areas[o] >= areas[best])) continue;
				if (pointInRing(pt.x, pt.y, rings[o])) best = o;
			}
			if (best < 0) keep[r] = false;
			else parent[r] = best;
		}

		let total = 0;
		const start = [],
			len = [];
		for (let r = 0; r < rings.length; r++) {
			start.push(total);
			len.push(keep[r] ? rings[r].length : 0);
			total += len[r];
		}

		const X = new Float64Array(total),
			Y = new Float64Array(total),
			prev = new Int32Array(total),
			next = new Int32Array(total),
			ringOf = new Int32Array(total),
			ver = new Int32Array(total),
			alive = new Uint8Array(total),
			removedAt = new Int32Array(total).fill(0x7fffffff);
		const cnt = len.slice();
		const holesOf = rings.map(() => []);
		for (let r = 0; r < rings.length; r++) {
			if (parent[r] >= 0 && keep[r]) holesOf[parent[r]].push(r);
			for (let k = 0; k < len[r]; k++) {
				const i = start[r] + k;
				X[i] = rings[r][k].x;
				Y[i] = rings[r][k].y;
				prev[i] = start[r] + ((k + len[r] - 1) % len[r]);
				next[i] = start[r] + ((k + 1) % len[r]);
				ringOf[i] = r;
				alive[i] = 1;
			}
		}

		let minX = Infinity,
			minY = Infinity,
			maxX = -Infinity,
			maxY = -Infinity;
		for (let i = 0; i < total; i++) {
			if (X[i] < minX) minX = X[i];
			if (X[i] > maxX) maxX = X[i];
			if (Y[i] < minY) minY = Y[i];
			if (Y[i] > maxY) maxY = Y[i];
		}
		const cell = Math.max(1, Math.sqrt(((maxX - minX) * (maxY - minY)) / Math.max(total, 1)) * 3);
		const gw = Math.floor((maxX - minX) / cell) + 1,
			gh = Math.floor((maxY - minY) / cell) + 1;
		const grid = new Array(gw * gh);
		for (let i = 0; i < total; i++) {
			const g = Math.floor((Y[i] - minY) / cell) * gw + Math.floor((X[i] - minX) / cell);
			(grid[g] ??= []).push(i);
		}

		const area2 = (i) => Math.abs(cross(X[prev[i]], Y[prev[i]], X[i], Y[i], X[next[i]], Y[next[i]]));

		const blocker = (i) => {
			const p = prev[i],
				q = next[i];
			const ax = X[p],
				ay = Y[p],
				bx = X[i],
				by = Y[i],
				cx = X[q],
				cy = Y[q];
			const o = cross(ax, ay, bx, by, cx, cy) > 0 ? 1 : -1;
			const x0 = Math.min(ax, bx, cx),
				x1 = Math.max(ax, bx, cx),
				y0 = Math.min(ay, by, cy),
				y1 = Math.max(ay, by, cy);
			const gx0 = Math.floor((x0 - minX) / cell),
				gx1 = Math.floor((x1 - minX) / cell),
				gy0 = Math.floor((y0 - minY) / cell),
				gy1 = Math.floor((y1 - minY) / cell);
			for (let gy = gy0; gy <= gy1; gy++) {
				for (let gx = gx0; gx <= gx1; gx++) {
					const list = grid[gy * gw + gx];
					if (!list) continue;
					for (let n = 0; n < list.length; n++) {
						const j = list[n];
						if (!alive[j] || j == p || j == i || j == q) continue;
						const x = X[j],
							y = Y[j];
						if (x < x0 || x > x1 || y < y0 || y > y1) continue;
						if (
							(x == ax && y == ay) ||
							(x == bx && y == by) ||
							(x == cx && y == cy) ||
							cross(ax, ay, bx, by, x, y) * o < 0 ||
							cross(bx, by, cx, cy, x, y) * o < 0 ||
							cross(cx, cy, ax, ay, x, y) * o < 0
						) {
							continue;
						}
						return j;
					}
				}
			}
			return -1;
		};

		const heap = new OutlineMinHeap();
		const top = { key: 0, idx: 0, ver: 0 };
		const push = (i) => {
			ver[i]++;
			heap.push(area2(i) * 0.5, i, ver[i]);
		};

		const eventEnd = [];
		const eventSig = [];
		let sig = 0;
		let removed = 0;
		const waiting = new Map();
		const wake = (j) => {
			const list = waiting.get(j);
			if (!list) return;
			waiting.delete(j);
			for (const i of list) if (alive[i]) push(i);
		};
		const kill = (i) => {
			alive[i] = 0;
			removedAt[i] = eventEnd.length;
			removed++;
			wake(i);
		};
		const killRing = (r) => {
			for (let k = 0; k < len[r]; k++) if (alive[start[r] + k]) kill(start[r] + k);
			cnt[r] = 0;
		};

		const UNCHECKED_AREA = 0.01;

		for (let phase = 0; phase < 2 && removed < total; phase++) {
			heap.clear();
			for (let i = 0; i < total; i++) if (alive[i]) push(i);
			while (heap.size > 0) {
				heap.popInto(top);
				const key = top.key,
					i = top.idx,
					v = top.ver;
				if (!alive[i] || v != ver[i]) continue;
				const r = ringOf[i];
				if (cnt[r] <= 3) {
					killRing(r);
					for (const h of holesOf[r]) killRing(h);
					eventEnd.push(removed);
					eventSig.push((sig = Math.max(sig, key)));
					continue;
				}
				if (phase == 0 && key > UNCHECKED_AREA) {
					const b = blocker(i);
					if (b >= 0) {
						if (!waiting.has(b)) waiting.set(b, []);
						waiting.get(b).push(i);
						continue;
					}
				}
				const p = prev[i],
					q = next[i];
				next[p] = q;
				prev[q] = p;
				cnt[r]--;
				kill(i);
				eventEnd.push(removed);
				eventSig.push((sig = Math.max(sig, key)));
				push(p);
				push(q);
			}
		}

		const groupsAt = (e) => {
			const ringAt = (r) => {
				const ring = [];
				for (let k = 0; k < len[r]; k++) {
					const i = start[r] + k;
					if (removedAt[i] > e) ring.push({ x: X[i], y: Y[i], i });
				}
				return ring;
			};
			const groups = new Map();
			for (let r = 0; r < rings.length; r++) {
				if (!keep[r] || parent[r] >= 0) continue;
				const ring = ringAt(r);
				if (ring.length >= 3) groups.set(r, { outer: ring, holes: [] });
			}
			for (let r = 0; r < rings.length; r++) {
				if (!keep[r] || parent[r] < 0 || !groups.has(parent[r])) continue;
				const ring = ringAt(r);
				if (ring.length >= 3) groups.get(parent[r]).holes.push(ring);
			}
			return [...groups.values()];
		};

		let holeRings = 0,
			area = 0;
		for (let r = 0; r < rings.length; r++) {
			if (!keep[r]) continue;
			if (parent[r] >= 0) holeRings++;
			area += areas[r];
		}

		// the points removed between i and j (both alive at level e), or null if they aren't adjacent then
		const removedBetween = (i, j, e) => {
			const r = ringOf[i];
			if (r != ringOf[j]) return null;
			const s0 = start[r],
				n = len[r],
				end = j - s0;
			for (const step of [1, n - 1]) {
				const between = [];
				let k = (i - s0 + step) % n;
				while (k != end && removedAt[s0 + k] <= e) {
					between.push(s0 + k);
					k = (k + step) % n;
				}
				if (k == end) return between;
			}
			return null;
		};

		return {
			total,
			holes: holeRings,
			area,
			X,
			Y,
			removedBetween,
			events: eventEnd.length,
			aliveAt: (e) => total - (e < 0 ? 0 : eventEnd[e]),
			lastEventBelow: (area) => {
				let lo = -1,
					hi = eventSig.length - 1;
				while (lo < hi) {
					const mid = (lo + hi + 1) >> 1;
					if (eventSig[mid] <= area) lo = mid;
					else hi = mid - 1;
				}
				return lo;
			},
			groupsAt
		};
	}

	function isConvex(pts) {
		const n = pts.length;
		for (let i = 0; i < n; i++) {
			const a = pts[i],
				b = pts[(i + 1) % n];
			for (let j = 0; j < n; j++) {
				if (j == i || j == (i + 1) % n) continue;
				if (cross(a.x, a.y, b.x, b.y, pts[j].x, pts[j].y) < -EPS) return false;
			}
		}
		return true;
	}

	function dropStraight(pts) {
		let out = pts;
		let changed = true;
		while (changed && out.length > 3) {
			changed = false;
			for (let i = 0; i < out.length; i++) {
				const a = out[(i + out.length - 1) % out.length],
					b = out[i],
					c = out[(i + 1) % out.length];
				if (Math.abs(cross(a.x, a.y, b.x, b.y, c.x, c.y)) <= EPS) {
					out = out.slice(0, i).concat(out.slice(i + 1));
					changed = true;
					break;
				}
			}
		}
		return out;
	}

	function segsCross(a, b, c, d) {
		const o1 = cross(a.x, a.y, b.x, b.y, c.x, c.y),
			o2 = cross(a.x, a.y, b.x, b.y, d.x, d.y),
			o3 = cross(c.x, c.y, d.x, d.y, a.x, a.y),
			o4 = cross(c.x, c.y, d.x, d.y, b.x, b.y);
		return o1 * o2 < 0 && o3 * o4 < 0;
	}

	function bridgeHoles(outer, holes) {
		const pts = outer.slice();
		if (!holes.length) return pts;

		const rings = [outer, ...holes];
		const segs = [];
		for (const r of rings) for (let i = 0; i < r.length; i++) segs.push([r[i], r[(i + 1) % r.length]]);
		const allPts = rings.flat();

		const same = (a, b) => a.x == b.x && a.y == b.y;
		const visible = (m, p) => {
			for (const [a, b] of segs) {
				if (same(a, m) || same(b, m) || same(a, p) || same(b, p)) continue;
				if (segsCross(m, p, a, b)) return false;
			}
			for (const q of allPts) {
				if (same(q, m) || same(q, p)) continue;
				if (Math.abs(cross(m.x, m.y, p.x, p.y, q.x, q.y)) <= EPS) {
					const dx = p.x - m.x,
						dy = p.y - m.y;
					const t = ((q.x - m.x) * dx + (q.y - m.y) * dy) / (dx * dx + dy * dy);
					if (t > 0 && t < 1) return false;
				}
			}
			const mx = (m.x + p.x) * 0.5,
				my = (m.y + p.y) * 0.5;
			let inside = 0;
			for (const r of rings) if (pointInRing(mx, my, r)) inside++;
			return inside % 2 == 1;
		};

		const used = new Set();
		const order = holes
			.map((h) => {
				let m = 0;
				for (let i = 1; i < h.length; i++) if (h[i].x > h[m].x) m = i;
				return { h, m };
			})
			.sort((a, b) => b.h[b.m].x - a.h[a.m].x);

		for (const { h, m } of order) {
			const M = h[m];
			const cands = pts
				.filter((p) => !used.has(p))
				.map((p) => ({ p, d: (p.x - M.x) ** 2 + (p.y - M.y) ** 2 }))
				.sort((a, b) => a.d - b.d);
			let P = null;
			for (const c of cands) {
				if (visible(M, c.p)) {
					P = c.p;
					break;
				}
			}
			if (!P) continue;
			const seq = [];
			for (let k = 0; k < h.length; k++) seq.push(h[(m + k) % h.length]);
			seq.push(M, P);
			pts.splice(pts.indexOf(P) + 1, 0, ...seq);
			segs.push([M, P]);
			used.add(M);
			used.add(P);
		}
		return pts;
	}

	function earClip(pts) {
		const n = pts.length;
		const prev = new Int32Array(n),
			next = new Int32Array(n);
		for (let i = 0; i < n; i++) {
			prev[i] = (i + n - 1) % n;
			next[i] = (i + 1) % n;
		}
		const tris = [];
		const turn = (i) => {
			const a = pts[prev[i]],
				b = pts[i],
				c = pts[next[i]];
			return cross(a.x, a.y, b.x, b.y, c.x, c.y);
		};
		const isEar = (a, b, c) => {
			const A = pts[a],
				B = pts[b],
				C = pts[c];
			if (cross(A.x, A.y, B.x, B.y, C.x, C.y) <= EPS) return false;
			for (let p = next[c]; p != a; p = next[p]) {
				const Q = pts[p];
				if ((Q.x == A.x && Q.y == A.y) || (Q.x == B.x && Q.y == B.y) || (Q.x == C.x && Q.y == C.y)) continue;
				if (
					cross(A.x, A.y, B.x, B.y, Q.x, Q.y) >= 0 &&
					cross(B.x, B.y, C.x, C.y, Q.x, Q.y) >= 0 &&
					cross(C.x, C.y, A.x, A.y, Q.x, Q.y) >= 0 &&
					turn(p) <= 0
				) {
					return false;
				}
			}
			return true;
		};
		const unlink = (i) => {
			next[prev[i]] = next[i];
			prev[next[i]] = prev[i];
		};

		let remaining = n,
			cur = 0;
		while (remaining > 3) {
			let found = -1;
			let i = cur;
			for (let k = 0; k < remaining; k++) {
				if (isEar(prev[i], i, next[i])) {
					found = i;
					break;
				}
				i = next[i];
			}
			if (found >= 0) {
				tris.push([prev[found], found, next[found]]);
				cur = next[found];
				unlink(found);
				remaining--;
				continue;
			}
			let degenerate = -1,
				convex = -1;
			i = cur;
			for (let k = 0; k < remaining; k++) {
				const t = turn(i);
				if (Math.abs(t) <= EPS) {
					degenerate = i;
					break;
				}
				if (t > 0 && convex < 0) convex = i;
				i = next[i];
			}
			const pick = degenerate >= 0 ? degenerate : convex;
			if (pick < 0) break;
			if (degenerate < 0) tris.push([prev[pick], pick, next[pick]]);
			cur = next[pick];
			unlink(pick);
			remaining--;
		}
		if (remaining == 3) {
			const a = prev[cur],
				c = next[cur];
			const A = pts[a],
				B = pts[cur],
				C = pts[c];
			if (cross(A.x, A.y, B.x, B.y, C.x, C.y) > EPS) tris.push([a, cur, c]);
		}
		return tris;
	}

	// does the work both merge passes share
	function mergePrepare(tris, pts) {
		const ids = new Map(),
			verts = [],
			canon = new Int32Array(pts.length).fill(-1);
		const cid = (i) => {
			let id = canon[i];
			if (id < 0) {
				const key = pts[i].x + ',' + pts[i].y;
				id = ids.get(key);
				if (id === undefined) {
					id = verts.length;
					ids.set(key, id);
					verts.push(pts[i]);
				}
				canon[i] = id;
			}
			return id;
		};
		const polys = tris.map((t) => t.map(cid));
		const K = 1 << 22;
		const owner = new Map();
		for (let pi = 0; pi < polys.length; pi++) {
			const P = polys[pi];
			for (let k = 0; k < P.length; k++) owner.set(P[k] * K + P[(k + 1) % P.length], pi);
		}

		const diags = [];
		for (const key of owner.keys()) {
			const u = Math.floor(key / K),
				v = key % K;
			if (u < v && owner.has(v * K + u)) {
				const d = (verts[u].x - verts[v].x) ** 2 + (verts[u].y - verts[v].y) ** 2;
				diags.push([u, v, d]);
			}
		}
		return { verts, polys, owner, diags, K };
	}

	function mergeTriangles(prep, longestFirst) {
		const { verts, K } = prep;
		// merging replaces polygons, never changes one, so a shallow copy is enough
		const polys = prep.polys.slice();
		const owner = new Map(prep.owner);
		const diags = prep.diags.slice().sort((a, b) => (longestFirst ? b[2] - a[2] : a[2] - b[2]));
		const register = (pi) => {
			const P = polys[pi];
			for (let k = 0; k < P.length; k++) owner.set(P[k] * K + P[(k + 1) % P.length], pi);
		};

		for (const [u, v] of diags) {
			const pa = owner.get(u * K + v),
				pb = owner.get(v * K + u);
			if (pa === undefined || pb === undefined || pa == pb) continue;
			const A = polys[pa],
				B = polys[pb];
			if (!A || !B) continue;
			const ia = A.indexOf(u),
				ib = B.indexOf(v);
			if (ia < 0 || ib < 0 || A[(ia + 1) % A.length] != v || B[(ib + 1) % B.length] != u) continue;
			if (A.length + B.length - 2 > MAX_POLY_VERTS) continue;

			const merged = [];
			for (let k = 1; k <= A.length; k++) merged.push(A[(ia + k) % A.length]);
			for (let k = 2; k < B.length; k++) merged.push(B[(ib + k) % B.length]);
			if (new Set(merged).size != merged.length) continue;
			const mp = merged.map((id) => verts[id]);
			if (!isConvex(mp)) continue;

			owner.delete(u * K + v);
			owner.delete(v * K + u);
			polys[pa] = merged;
			polys[pb] = null;
			register(pa);
		}
		return polys.filter(Boolean).map((P) => P.map((id) => verts[id]));
	}

	function decomposeGroup(outer, holes) {
		if (ringArea(outer) < 0) outer = outer.slice().reverse();
		holes = holes.map((h) => (ringArea(h) > 0 ? h.slice().reverse() : h));

		if (!holes.length && outer.length <= MAX_POLY_VERTS && isConvex(outer)) {
			const p = dropStraight(outer);
			return p.length >= 3 ? [p] : [];
		}

		const pts = bridgeHoles(outer, holes);
		const prep = mergePrepare(earClip(pts), pts);

		let best = null,
			bestCost = Infinity;
		for (const longestFirst of [false, true]) {
			const polys = mergeTriangles(prep, longestFirst)
				.map(dropStraight)
				.filter((p) => p.length >= 3);
			const cost = polys.reduce((s, p) => s + p.length, 0);
			if (cost < bestCost) {
				best = polys;
				bestCost = cost;
			}
		}
		return best;
	}

	function fitShapeCount(polys, count) {
		polys = polys.slice();

		// merge pieces or split polygons to match an explicit count
		while (polys.length > count) {
			let best = null;
			for (let i = 0; i < polys.length; i++) {
				for (let j = i + 1; j < polys.length; j++) {
					const hull = limitedConvexHull([...polys[i], ...polys[j]]);
					if (hull.length < 3) continue;
					const addedArea = Math.abs(ringArea(hull)) - Math.abs(ringArea(polys[i])) - Math.abs(ringArea(polys[j]));
					if (!best || addedArea < best.addedArea) best = { i, j, hull, addedArea };
				}
			}
			if (!best) break;
			polys[best.i] = best.hull;
			polys.splice(best.j, 1);
		}

		while (polys.length < count) {
			let split = -1,
				largestArea = 0;
			for (let i = 0; i < polys.length; i++) {
				const area = Math.abs(ringArea(polys[i]));
				if (area > largestArea) {
					largestArea = area;
					split = i;
				}
			}
			if (split < 0) break;

			const poly = polys[split];
			if (poly.length == 3) {
				let edge = 0,
					longest = 0;
				for (let i = 0; i < 3; i++) {
					const a = poly[i],
						b = poly[(i + 1) % 3],
						length = (b.x - a.x) ** 2 + (b.y - a.y) ** 2;
					if (length > longest) {
						longest = length;
						edge = i;
					}
				}
				const a = poly[edge],
					b = poly[(edge + 1) % 3],
					c = poly[(edge + 2) % 3],
					mid = { x: (a.x + b.x) * 0.5, y: (a.y + b.y) * 0.5 };
				polys.splice(split, 1, [a, mid, c], [mid, b, c]);
				continue;
			}

			let diagonal = null,
				longest = 0;
			for (let i = 0; i < poly.length; i++) {
				for (let j = i + 2; j < poly.length; j++) {
					if (i == 0 && j == poly.length - 1) continue;
					const a = poly[i],
						b = poly[j],
						length = (b.x - a.x) ** 2 + (b.y - a.y) ** 2;
					if (length > longest) {
						longest = length;
						diagonal = [i, j];
					}
				}
			}
			if (!diagonal) break;
			const [start, end] = diagonal;
			const first = poly.slice(start, end + 1);
			const second = poly.slice(end).concat(poly.slice(0, start + 1));
			polys.splice(split, 1, first, second);
		}
		return polys;
	}

	function convexHull(points) {
		const pts = points.slice().sort((a, b) => a.x - b.x || a.y - b.y);
		const turn = (o, a, b) => cross(o.x, o.y, a.x, a.y, b.x, b.y);
		const lower = [],
			upper = [];
		for (const p of pts) {
			while (lower.length >= 2 && turn(lower.at(-2), lower.at(-1), p) <= 0) lower.pop();
			lower.push(p);
		}
		for (let i = pts.length - 1; i >= 0; i--) {
			const p = pts[i];
			while (upper.length >= 2 && turn(upper.at(-2), upper.at(-1), p) <= 0) upper.pop();
			upper.push(p);
		}
		lower.pop();
		upper.pop();
		return lower.concat(upper);
	}

	function limitedConvexHull(points) {
		let hull = convexHull(points);
		// dropping a vertex keeps a convex polygon convex: drop the smallest-area one until it fits
		while (hull.length > MAX_POLY_VERTS) {
			let drop = 0,
				smallest = Infinity;
			for (let i = 0; i < hull.length; i++) {
				const p = hull[(i + hull.length - 1) % hull.length],
					q = hull[(i + 1) % hull.length];
				const area = Math.abs(cross(p.x, p.y, hull[i].x, hull[i].y, q.x, q.y));
				if (area < smallest) {
					smallest = area;
					drop = i;
				}
			}
			hull.splice(drop, 1);
		}
		hull = dropStraight(hull);
		return hull.length >= 3 ? hull : [];
	}

	// Shrinks an image longer than SHRINK_ABOVE to about SAMPLE_SIZE
	// by averaging block alpha. Point (x, y) in the result is (x * stride, y * stride) in the original.
	function downsample(data, w, h) {
		const longest = Math.max(w, h);
		const stride = longest > SHRINK_ABOVE ? Math.ceil(longest / SAMPLE_SIZE) : 1;
		if (stride == 1) return { data, w, h, stride };

		const sw = Math.ceil(w / stride),
			sh = Math.ceil(h / stride),
			sampled = new Uint8ClampedArray(sw * sh);
		for (let y = 0; y < sh; y++) {
			const y0 = y * stride,
				y1 = Math.min(h, y0 + stride);
			for (let x = 0; x < sw; x++) {
				const x0 = x * stride,
					x1 = Math.min(w, x0 + stride);
				let sum = 0;
				for (let yy = y0; yy < y1; yy++) {
					for (let xx = x0; xx < x1; xx++) sum += data[yy * w + xx];
				}
				sampled[y * sw + x] = sum / ((y1 - y0) * (x1 - x0));
			}
		}
		return { data: sampled, w: sw, h: sh, stride };
	}

	// Chooses how many shapes the whole image needs, making each count's shapes as
	// shapesForCount does for an explicit count.
	// 1. A convex image (or a speck) is its convex hull, one shape.
	// 2. Otherwise the fewest shapes that reach the minimum coverage.
	// 3. Then more shapes, only while each one adds a lot.
	function autoCount(rings, data, w, h, minCoverage, targetCoverage) {
		const score = coverageScorer(data, w, h);
		let fitter;
		const fit = (count) => (fitter ??= visvalingamFitter(rings))(count);

		const made = [],
			scored = [];
		const shapesAt = (count) => (made[count] ??= shapesForCount(rings, count, fit));
		const scoreAt = (count) => (scored[count] ??= score(shapesAt(count)));

		const hull = convexHull(rings.flat());
		if (score.opaque < MIN_SPLIT_AREA || (hull.length >= 3 && score([hull]) >= minCoverage)) {
			return shapesAt(1);
		}

		// shapes beyond what the most detailed outline is made of add nothing
		const most = Math.max(1, Math.min(MAX_SHAPES, fit(MAX_SHAPES).length));

		let count = 1;
		while (count <= most && scoreAt(count) < minCoverage) count++;

		if (count > most) {
			// the minimum can't be reached, so use the best there is
			let best = 1;
			for (let c = 2; c <= most; c++) if (scoreAt(c) > scoreAt(best) + 1e-9) best = c;
			return shapesAt(best);
		}

		const minGain = Math.max(MIN_GAIN, MIN_GAIN_PIXELS / score.opaque);
		while (count < most && scoreAt(count) < targetCoverage) {
			// the fewest shapes that add enough, looking ahead in case the next one doesn't
			let next = 0;
			for (let c = count + 1; !next && c <= Math.min(most, count + LOOKAHEAD); c++) {
				if (scoreAt(c) - scoreAt(count) >= minGain * (c - count)) next = c;
			}
			if (!next) break;
			count = next;
		}
		return shapesAt(count);
	}

	// Full-size shapes for a part whose count was found shrunk. The count can come up
	// short at full size, so it's raised until the minimum coverage is reached.
	function fullSizeShapes(rings, data, w, h, count, minCoverage) {
		if (count <= 1) return shapesForCount(rings, 1);

		const score = coverageScorer(data, w, h);
		let fitter;
		const fit = (c) => (fitter ??= visvalingamFitter(rings))(c);

		let best = shapesForCount(rings, count, fit),
			bestScore = score(best);
		for (let c = count; bestScore < minCoverage && c < MAX_SHAPES; ) {
			const polys = shapesForCount(rings, ++c, fit);
			const s = score(polys);
			if (s > bestScore) {
				best = polys;
				bestScore = s;
			}
		}
		return best;
	}

	// balances shape count against coverage for the whole image, so VW can spread shapes across parts
	function autoShapes(data, w, h, alphaThreshold, minCoverage) {
		const sample = downsample(data, w, h);
		let rings = traceImageOutlines(sample.data, sample.w, sample.h, alphaThreshold);
		if (!rings.length) return [];

		const shrunkCoverage = minCoverage + (sample.stride > 1 ? SHRUNK_COVERAGE_MARGIN : 0);
		let polys = autoCount(rings, sample.data, sample.w, sample.h, shrunkCoverage, minCoverage);

		if (sample.stride > 1) {
			rings = traceImageOutlines(data, w, h, alphaThreshold);
			if (rings.length) polys = fullSizeShapes(rings, data, w, h, polys.length, minCoverage);
		}
		return polys;
	}

	// Scores polygon coverage: opaque pixels covered / (all opaque pixels + transparent pixels covered).
	// Opaque pixels are counted once per image, and each polygon set is scored per row from
	// where polygon edges cross it. A pixel is covered exactly when
	// pointInRing(x + 0.5, y + 0.5, poly) says so (pixel (x, y) spans (x, y)-(x + 1, y + 1)).
	function coverageScorer(data, w, h) {
		const stride = w + 1;
		// opaqueBefore[y * stride + x]: opaque pixels in row y left of column x
		const opaqueBefore = new Int32Array(stride * h);
		let opaque = 0;
		for (let y = 0; y < h; y++) {
			let count = 0;
			for (let x = 0; x < w; x++) {
				if (data[y * w + x] >= 128) count++;
				opaqueBefore[y * stride + x + 1] = count;
			}
			opaque += count;
		}

		// room for a polygon with up to 4096 edges crossing a row
		const crossings = new Float64Array(4096);
		const spans = [];

		const scorer = (polys) => {
			const n = polys.length;
			const top = new Float64Array(n),
				bottom = new Float64Array(n);
			let firstRow = h,
				lastRow = -1;
			for (let p = 0; p < n; p++) {
				const poly = polys[p];
				let min = Infinity,
					max = -Infinity;
				for (let i = 0; i < poly.length; i++) {
					const y = poly[i].y;
					if (y < min) min = y;
					if (y > max) max = y;
				}
				top[p] = min;
				bottom[p] = max;
				// rows whose centers are between the polygon's top and bottom
				firstRow = Math.min(firstRow, Math.max(0, Math.ceil(min - 0.5)));
				lastRow = Math.max(lastRow, Math.min(h - 1, Math.floor(max - 0.5)));
			}

			let covered = 0,
				intersection = 0;
			for (let y = firstRow; y <= lastRow; y++) {
				const yc = y + 0.5;
				// spans = [first column, last column, ...] covered by each polygon in this row
				spans.length = 0;
				for (let p = 0; p < n; p++) {
					if (yc < top[p] || yc > bottom[p]) continue;
					const poly = polys[p];
					let count = 0;
					for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
						const a = poly[i],
							b = poly[j];
						if (a.y > yc != b.y > yc) {
							const x = ((b.x - a.x) * (yc - a.y)) / (b.y - a.y) + a.x;
							let k = count++;
							for (; k > 0 && crossings[k - 1] > x; k--) crossings[k] = crossings[k - 1];
							crossings[k] = x;
						}
					}
					// a pixel is inside from one crossing up to, not including, the next
					for (let c = 0; c + 1 < count; c += 2) {
						const first = Math.max(0, Math.ceil(crossings[c] - 0.5)),
							last = Math.min(w - 1, Math.ceil(crossings[c + 1] - 0.5) - 1);
						if (first <= last) spans.push(first, last);
					}
				}
				if (!spans.length) continue;

				for (let s = 2; s < spans.length; s += 2) {
					const first = spans[s],
						last = spans[s + 1];
					let k = s - 2;
					for (; k >= 0 && spans[k] > first; k -= 2) {
						spans[k + 2] = spans[k];
						spans[k + 3] = spans[k + 1];
					}
					spans[k + 2] = first;
					spans[k + 3] = last;
				}

				// merge overlapping spans and count what they cover
				const row = y * stride;
				let first = spans[0],
					last = spans[1];
				for (let s = 2; s <= spans.length; s += 2) {
					if (s < spans.length && spans[s] <= last + 1) {
						if (spans[s + 1] > last) last = spans[s + 1];
						continue;
					}
					covered += last - first + 1;
					intersection += opaqueBefore[row + last + 1] - opaqueBefore[row + first];
					if (s < spans.length) {
						first = spans[s];
						last = spans[s + 1];
					}
				}
			}
			return intersection / (opaque + (covered - intersection) || 1);
		};
		scorer.opaque = opaque;
		return scorer;
	}

	// Takes back removed outline points for a convex shape (see REFINE_MIN_GAIN), biggest gain first
	function refineShape(poly, order, e) {
		if (poly.length >= MAX_POLY_VERTS || poly.some((p) => p.i === undefined)) return poly;

		const { X, Y } = order;
		const minGain = REFINE_MIN_GAIN * Math.abs(order.area);
		const best = new Map();
		// the removed point past edge a-b that adds the most area
		const outFrom = (a, b) => {
			const key = a.i * order.total + b.i;
			if (best.has(key)) return best.get(key);
			let found = null;
			const between = order.removedBetween(a.i, b.i, e);
			const length = Math.hypot(b.x - a.x, b.y - a.y);
			if (between && between.length && length > 0) {
				let most = REFINE_MIN_DEVIATION;
				for (const g of between) {
					// the shape is left of its edges, so outside is right
					const out = -cross(a.x, a.y, b.x, b.y, X[g], Y[g]) / length;
					if (out > most) {
						most = out;
						found = { x: X[g], y: Y[g], i: g, gain: (out * length) / 2 };
					}
				}
			}
			best.set(key, found);
			return found;
		};

		let pts = poly;
		while (pts.length < MAX_POLY_VERTS) {
			const options = [];
			for (let j = 0; j < pts.length; j++) {
				const c = outFrom(pts[j], pts[(j + 1) % pts.length]);
				if (c && c.gain >= minGain) options.push({ j, c });
			}
			options.sort((a, b) => b.c.gain - a.c.gain);

			let taken = false;
			for (const { j, c } of options) {
				const next = pts.slice(0, j + 1).concat([c], pts.slice(j + 1));
				if (isConvex(next)) {
					pts = next;
					taken = true;
					break;
				}
			}
			if (!taken) break;
		}
		return pts;
	}

	// Returns a function that makes the shapes for a count. The outline is simplified once.
	function visvalingamFitter(rings) {
		const order = visvalingamOrder(rings);
		const cache = new Map();
		const evalAt = (e) => {
			let polys = cache.get(e);
			if (!polys) {
				polys = [];
				for (const g of order.groupsAt(e)) polys.push(...decomposeGroup(g.outer, g.holes));
				cache.set(e, polys);
			}
			return polys;
		};

		const last = order.events - 2;
		const finest = Math.min(order.lastEventBelow(MIN_DETAIL), last);

		const fit = (k, from) => {
			let lo = from,
				hi = last;
			while (lo < hi) {
				const mid = (lo + hi) >> 1;
				if (order.aliveAt(mid) <= k * MAX_POLY_VERTS) hi = mid;
				else lo = mid + 1;
			}
			if (evalAt(lo).length <= k) return lo;

			// n vertices and h holes make at most n + 2h - 2 triangles, and merging only lowers that,
			// so from the first level with that few vertices on, the shapes fit without counting
			hi = last;
			const few = k + 2 - 2 * order.holes;
			if (few >= 3) {
				let a = lo,
					b = last;
				while (a < b) {
					const mid = (a + b) >> 1;
					if (order.aliveAt(mid) <= few) b = mid;
					else a = mid + 1;
				}
				if (order.aliveAt(a) <= few) hi = a;
			}
			while (lo < hi) {
				const mid = (lo + hi) >> 1;
				if (evalAt(mid).length <= k) hi = mid;
				else lo = mid + 1;
			}
			let best = lo;
			while (best < last && evalAt(best).length > k) best++;
			for (let e = best - 1; e >= Math.max(from, best - 4); e--) {
				if (evalAt(e).length <= k) best = e;
			}
			return best;
		};

		const refined = new Map();
		const refinedAt = (e) => {
			let polys = refined.get(e);
			if (!polys) {
				polys = evalAt(e).map((poly) => refineShape(poly, order, e).map((p) => ({ x: p.x, y: p.y })));
				refined.set(e, polys);
			}
			return polys;
		};

		return (count) => refinedAt(fit(Math.max(1, Math.round(count)), finest));
	}

	// the shapes for an explicit count, which auto also picks from. fit makes shapes for a count above 1
	function shapesForCount(rings, count, fit) {
		const requested = Math.round(count);
		if (requested <= 1) {
			const hull = limitedConvexHull(rings.flat());
			if (hull.length) return [hull];
		}
		return fitShapeCount((fit ?? visvalingamFitter(rings))(count), requested);
	}

	function computeImageOutlineShapes(data, w, h, coverage, alphaThreshold = 0.5) {
		if (coverage < 1) return autoShapes(data, w, h, alphaThreshold, coverage);

		const rings = traceImageOutlines(data, w, h, alphaThreshold);
		if (!rings.length) return [];

		return shapesForCount(rings, coverage);
	}

	function minWidth(pts) {
		let min = Infinity;
		for (let i = 0; i < pts.length; i++) {
			const a = pts[i],
				b = pts[(i + 1) % pts.length];
			const len = Math.hypot(b.x - a.x, b.y - a.y);
			if (!len) return 0;
			let far = 0;
			for (const p of pts) far = Math.max(far, Math.abs(cross(a.x, a.y, b.x, b.y, p.x, p.y)) / len);
			min = Math.min(min, far);
		}
		return min;
	}

	return { computeImageOutlineShapes, minWidth };
}

let mainOutlineLib;
const getOutlineLib = () => (mainOutlineLib ??= outlineLib());

let outlineWorker;

function getOutlineWorker() {
	if (
		typeof Bun != 'undefined' ||
		typeof window == 'undefined' ||
		!globalThis.Worker ||
		!globalThis.Blob ||
		!globalThis.URL?.createObjectURL
	)
		return null;
	if (outlineWorker) return outlineWorker;

	const source = `const outline = (${outlineLib.toString()})();
self.onmessage = ({ data: { alpha, w, h, count }, ports: [port] }) =>
	port.postMessage(outline.computeImageOutlineShapes(new Uint8ClampedArray(alpha), w, h, count));`;
	const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
	try {
		outlineWorker = new Worker(url);
	} finally {
		URL.revokeObjectURL(url);
	}
	return outlineWorker;
}

// each request gets its own MessageChannel, so the worker replies straight to the
// promise that asked and no request ids have to be tracked. Takes ownership of alpha.
function computeOutlineShapesInWorker(worker, alpha, w, h, count) {
	return new Promise((resolve, reject) => {
		const { port1, port2 } = new MessageChannel();
		const settle = (fn, value) => {
			worker.removeEventListener('error', onError);
			port1.close();
			fn(value);
		};
		const onError = (event) => {
			if (outlineWorker == worker) outlineWorker = null;
			worker.terminate();
			settle(reject, event.error || new Error(event.message || 'Image outline worker failed.'));
		};
		port1.onmessage = ({ data }) => settle(resolve, data);
		port1.onmessageerror = () => settle(reject, new Error('Image outline worker message failed.'));
		worker.addEventListener('error', onError);
		try {
			worker.postMessage({ alpha: alpha.buffer, w, h, count }, [alpha.buffer, port2]);
		} catch (error) {
			settle(reject, error);
		}
	});
}

function getImageRGBA(img, frame) {
	const src = img.canvas || img;
	const pixelDensity = img._pixelDensity || 1;
	if (frame) {
		const w = Math.round(frame.w * pixelDensity),
			h = Math.round(frame.h * pixelDensity);
		const refreshed = !frame.data || img.modified;
		if (refreshed) {
			frame.data = img.ctx.getImageData(
				Math.round(frame.x * pixelDensity),
				Math.round(frame.y * pixelDensity),
				w,
				h
			).data;
		}
		return { data: frame.data, w, h, refreshed };
	}

	const w = src.naturalWidth || src.width,
		h = src.naturalHeight || src.height;
	const refreshed = !img.data || img.modified;
	if (refreshed) img.data = img.ctx.getImageData(0, 0, w, h).data;
	return { data: img.data, w, h, refreshed };
}

// the outline code only needs the alpha channel, a quarter of the RGBA bytes
function getImageAlpha(rgba) {
	const alpha = new Uint8ClampedArray(rgba.length / 4);
	for (let i = 0; i < alpha.length; i++) alpha[i] = rgba[i * 4 + 3];
	return alpha;
}

// #endregion image outline colliders

globalThis.Canvas ??= () => {
	p5._friendlyError(`Visit https://github.com/q5play/p5-compat to learn how to use q5play with p5.js`);
	throw new Error();
};

(p5 || Q5).registerAddon((_, __, l) => {
	// add lifecycle hooks for q5play
	l.presetup = q5playPreSetup;
	l.postsetup = q5playPostSetup;
	l.predraw = q5playUpdate;
	l.postdraw = q5playPostDraw;
	l.remove = q5playRemove;
});
