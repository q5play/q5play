/** @module q5play */

import 'q5';

// only used to build the q5play.org/docs
// import type { b2BodyId, b2WorldId, b2JointId } from './Box2D.deluxe.d.ts';

declare global {
	class Q5Play {
		/**
		 * Contains all the sprites in the sketch.
		 *
		 * Users should use the `allSprites` group instead
		 * because this object includes deleted sprites.
		 *
		 * The keys are the sprite's unique ids.
		 */
		sprites: {
			[key: number]: Sprite;
		};

		/**
		 * Contains all the groups in the sketch.
		 *
		 * The keys are the group's unique ids.
		 */
		groups: {
			[key: number]: Group;
		};

		groupsCreated: number;
		spritesCreated: number;
		spritesDrawn: number;

		/**
		 * The default color palette, at index 0 of this array,
		 * has all the letters of the English alphabet mapped to colors.
		 */
		palettes: any[];

		/**
		 * Friendly rounding makes some Sprite getters return nice rounded numbers
		 * if a decimal value is within linear slop range (+/-0.005) or
		 * angular slop range (+/-0.000582 radians) of a whole number.
		 *
		 * This is because Box2D physics calculations can result in
		 * floating point drift, which beginners wouldn't expect.
		 *
		 * Setting to false can slightly improve performance.
		 * @default true
		 */
		friendlyRounding: boolean;

		/**
		 * Information about the operating system being used.
		 */
		os: {};

		context: string;
		hasMouse: boolean;
		standardizeKeyboard: boolean;

		/**
		 * Set to true to disable q5play's console logs, warnings, and error messages.
		 * Severe errors will still be thrown.
		 */
		silent: boolean;

		/**
		 * Set to true to disable q5play's console logs.
		 * Warnings and errors will still be shown, and severe errors will still be thrown.
		 */
		quiet: boolean;

		/**
		 * Displays the version of q5play being used,
		 * the number of sprites being drawn
		 * and a realtime graphing of the current FPS.
		 *
		 * FPS in this context refers to how many frames per second your
		 * computer can generate, only based on the physics calculations and
		 * other processes necessary to generate a frame, but not
		 * including the delay between when frames are actually shown on
		 * the screen. The higher the FPS, the better your game is
		 * performing.
		 *
		 * You can use this function for approximate performance testing.
		 * But for the most accurate results, use your web browser's
		 * performance testing tools.
		 *
		 * Generally having less sprites and using a smaller canvas will
		 * make your game perform better. Also drawing images is faster
		 * than drawing shapes.
		 * @default false
		 */
		renderStats: boolean;

		/**
		 * "Made with q5play" [splash screen](https://en.wikipedia.org/wiki/Splash_screen)
		 * displayed during initial page load by default.
		 */
		splashScreen(): Promise<void>;

		/**
		 * Runs automatically before each q5.draw function call.
		 */
		update(): void;

		/**
		 * Runs automatically after each q5.draw function call.
		 */
		draw(): void;
	}
	const q5play: Q5Play;

	/**
	 * Box2D v3 ported to WASM is used by
	 * q5play to simulate physics.
	 *
	 * This variable enables direct access to the Box2D API for
	 * advanced users who want to do things that aren't wrapped
	 * by q5play.
	 */
	const Box2D: any;

	/**
	 * Don't create Shapes directly; use `sprite.addCollider()`
	 * or `sprite.addSensor()` instead.
	 */
	class Shape {
		sprite: Sprite;
		type: string;
		geom: any;
		density: number;
		applyWind(speed: number, angle: number, drag?: number, lift?: number): void;
		scaleBy(scaleX: number, scaleY?: number): void;
		delete(): void;
	}

	/**
	 * Colliders are added to a sprite's physics body to cause
	 * physical collisions with other sprites.
	 *
	 * Don't create Colliders directly; use Sprite.addCollider() instead.
	 */
	class Collider extends Shape {
		friction: number;
		bounciness: number;
		density: number;
		get rollingResistance(): number;
		set rollingResistance(val: number);
		get surfaceSpeed(): number;
		set surfaceSpeed(val: number);
	}

	/**
	 * Sensor are added to a sprite's physics body to detect overlaps
	 * without causing physical collisions.
	 *
	 * Don't create Sensors directly; use Sprite.addSensor() instead.
	 *
	 * @extends Shape
	 */
	class Sensor extends Shape {
		_isSensor: boolean;
		density: number;
	}

	/**
	 * A Visual object stores an image or animation(s)
	 * which can be displayed with respect to the camera.
	 */
	class Visual {
		/**
		 * Horizontal position of the visual.
		 */
		x: number;

		/**
		 * Vertical position of the visual.
		 */
		y: number;

		/**
		 * Horizontal velocity of the visual.
		 */
		vx: number;

		/**
		 * Vertical velocity of the visual.
		 */
		vy: number;

		/**
		 * Draws the visual on the canvas.
		 */
		draw(): void;

		/**
		 * Current image or frame of animation being displayed.
		 */
		get img(): Q5.Image;
		set img(image: string | Q5.Image);

		/**
		 * Current animation.
		 */
		get ani(): Ani;
		set ani(val: Ani);

		/**
		 * Stores animations.
		 * Keys are the animation label, values are Ani objects
		 */
		get anis(): Anis;

		/**
		 * Adds an animation to the Sprite or Visual.
		 *
		 * @param spriteSheetURL the URL of the sprite sheet image
		 * @param frameCount the number of frames in the sprite sheet
		 * @returns A promise that fulfills when the animation is loaded
		 */
		addAni(spriteSheetURL: string, frameCount: number): Promise<void>;

		/**
		 * Adds an animation to the Sprite or Visual.
		 *
		 * @param spriteSheetURL the URL of the sprite sheet image
		 * @param frameCount the number of frames in the sprite sheet
		 * @param frameSize the size of each frame in the sprite sheet in the format "WIDTHxHEIGHT" (example: "32x32")
		 * @returns A promise that fulfills when the animation is loaded
		 */
		addAni(spriteSheetURL: string, frameCount: number, frameSize: string): Promise<void>;

		/**
		 * Adds an animation to the Sprite or Visual.
		 *
		 * @param firstFrameURL the URL of the first animation frame
		 * @param lastFrameIdx the index of the last animation frame, must be given as a string
		 * @returns A promise that fulfills when the animation is loaded
		 */
		addAni(firstFrameURL: string, lastFrameIdx: string): Promise<void>;

		/**
		 * Add multiple animations to the Sprite or Visual.
		 *
		 * @param atlases an object with animation names as keys and
		 * an animation or animation atlas as values
		 * @returns A promise that fulfills when the animations are loaded
		 */
		addAnis(atlases: {}): Promise<void>;

		/**
		 * Add multiple animations to the Sprite or Visual.
		 *
		 * @param spriteSheetURL the URL of the sprite sheet image
		 * @param atlases an object with animation names as keys and
		 * an animation or animation atlas as values
		 * @returns A promise that fulfills when the animations are loaded
		 */
		addAnis(spriteSheetURL: string, atlases: {}): Promise<void>;

		/**
		 * Add multiple animations to the Sprite or Visual.
		 *
		 * @param spriteSheetURL the URL of the sprite sheet image
		 * @param frameSize the size of each frame in the sprite sheet in the format "WIDTHxHEIGHT" (example: "32x32")
		 * @param atlases an object with animation names as keys and
		 * an animation or animation atlas as values
		 * @returns A promise that fulfills when the animations are loaded
		 */
		addAnis(spriteSheetURL: string, frameSize: string, atlases: {}): Promise<void>;

		/**
		 * Changes the sprite's animation. Use `addAni` to define the
		 * animation(s) first.
		 *
		 * @param name the name of the animation to switch to
		 */
		changeAni(name: string): void;

		/**
		 * Plays an animation.
		 *
		 * You can put special modifier characters before the name:
		 * - "!" plays it backwards
		 * - ">" or "<" horizontally flips it
		 * - "^" vertically flips it
		 *
		 * @param name the name of the animation to play
		 * @returns A promise that fulfills when the animation completes
		 */
		playAni(name: string): Promise<void>;

		/**
		 * Plays a sequence of animations.
		 *
		 * You can put special modifier characters before each ani name:
		 * - "!" plays it backwards
		 * - ">" or "<" horizontally flips it
		 * - "^" vertically flips it
		 *
		 * You can put sequence modifiers at the end of the sequence:
		 * - "**" loops it indefinitely
		 * - ";;" stops it on the last ani's last frame
		 *
		 * @param sequence the names of animations
		 * @returns A promise that fulfills when the sequence completes
		 */
		playAnis(...sequence: string[]): Promise<void>;
	}

	const DYNAMIC: 'dynamic';
	const DYN: 'dynamic';
	const STATIC: 'static';
	const STA: 'static';
	const KINEMATIC: 'kinematic';
	const KIN: 'kinematic';

	/**
	 * A Sprite has a Box2D physics body with a collider (by default), which can interact with other sprites in the physics simulation.
	 */
	class Sprite extends Visual {
		/**
		 * Creates a new sprite.
		 *
		 * Input parameters are optional. A sprite's default position is in the
		 * center of the canvas [0,0] and default box collider is 50x50 pixels.
		 *
		 * @param x horizontal position
		 * @param y vertical position
		 * @param w width of the collider
		 * @param h height of the collider
		 * @param physicsType physics type is DYNAMIC by default, can be
		 * STATIC or KINEMATIC
		 */
		constructor(x?: number, y?: number, w?: number, h?: number, physicsType?: string);

		/**
		 * Creates a new sprite.
		 * @param x horizontal position
		 * @param y vertical position
		 * @param w width of the collider
		 * @param h height of the collider
		 * @param roundedRadius corner radius for a rounded box collider
		 * @param physicsType physics type is DYNAMIC by default, can be
		 * STATIC or KINEMATIC
		 */
		constructor(x?: number, y?: number, w?: number, h?: number, roundedRadius?: number, physicsType?: string);

		/**
		 * Creates a new sprite with a circle collider.
		 * @param x horizontal position
		 * @param y vertical position
		 * @param d diameter of the circle collider
		 * @param physicsType physics type is DYNAMIC by default, can be
		 * STATIC or KINEMATIC
		 */
		constructor(x: number, y: number, d: number, physicsType?: string);

		/**
		 * Creates a new sprite with a capsule collider.
		 * @param points array of two [x, y] points defining the capsule's endpoints
		 * @param roundedRadius the radius of the capsule's rounded ends
		 * @param physicsType physics type is DYNAMIC by default, can be
		 * STATIC or KINEMATIC
		 */
		constructor(points: [number, number][], roundedRadius: number, physicsType?: string);

		/**
		 * Creates a new sprite with a chain or polygon collider defined by absolute vertex positions.
		 * If the first and last vertex are the same and the shape is convex, it becomes a polygon.
		 * @param vertices array of [x, y] vertex positions
		 * @param physicsType physics type is DYNAMIC by default, can be STATIC or KINEMATIC
		 */
		constructor(vertices: [number, number][], physicsType?: string);

		/**
		 * Creates a new sprite with a chain collider defined by relative vertex offsets from the sprite's position.
		 * @param x horizontal position
		 * @param y vertical position
		 * @param vertices array of relative [x, y] vertex offsets
		 * @param physicsType physics type is DYNAMIC by default, can be STATIC or KINEMATIC
		 */
		constructor(x: number, y: number, vertices: [number, number][], physicsType?: string);

		/**
		 * Creates a new sprite with a chain collider defined by alternating segment lengths and angles.
		 * Each angle is relative to the previous segment's angle.
		 * If the last value is 5, the chain is closed into a loop.
		 * @param x horizontal position
		 * @param y vertical position
		 * @param distAngles alternating segment lengths and relative angles; append 5 to close the chain
		 * @param physicsType physics type is DYNAMIC by default, can be STATIC or KINEMATIC
		 */
		constructor(x: number, y: number, distAngles: number[], physicsType?: string);

		/**
		 * Creates a new sprite with a rounded chain collider defined by alternating segment lengths and angles.
		 * Each angle is relative to the previous segment's angle.
		 * If the last value is 5, the chain is closed into a loop.
		 * @param x horizontal position
		 * @param y vertical position
		 * @param distAngles alternating segment lengths and relative angles; append 5 to close the chain
		 * @param roundedRadius the rounded radius of the chain's segments
		 * @param physicsType physics type is DYNAMIC by default, can be STATIC or KINEMATIC
		 */
		constructor(x: number, y: number, distAngles: number[], roundedRadius: number, physicsType?: string);

		/**
		 * Creates a new sprite with a regular polygon collider.
		 * @param x horizontal position
		 * @param y vertical position
		 * @param sideLength the length of each side of the polygon
		 * @param polygonName 'triangle', 'square', 'pentagon', 'hexagon', 'septagon', or 'octagon'
		 * @param roundedRadius corner radius for a rounded polygon
		 * @param physicsType physics type is DYNAMIC by default, can be STATIC or KINEMATIC
		 */
		constructor(
			x: number,
			y: number,
			sideLength: number,
			polygonName: string,
			roundedRadius?: number,
			physicsType?: string
		);

		constructor(ani: string | Ani | Q5.Image, x?: number, y?: number, w?: number, h?: number, physicsType?: string);
		constructor(
			ani: string | Ani | Q5.Image,
			x?: number,
			y?: number,
			w?: number,
			h?: number,
			roundedRadius?: number,
			physicsType?: string
		);
		constructor(ani: string | Ani | Q5.Image, x: number, y: number, d: number, physicsType?: string);
		constructor(ani: string | Ani | Q5.Image, points: [number, number][], roundedRadius: number, physicsType?: string);
		constructor(ani: string | Ani | Q5.Image, vertices: [number, number][], physicsType?: string);
		constructor(ani: string | Ani | Q5.Image, x: number, y: number, vertices: [number, number][], physicsType?: string);
		constructor(ani: string | Ani | Q5.Image, x: number, y: number, distAngles: number[], physicsType?: string);
		constructor(
			ani: string | Ani | Q5.Image,
			x: number,
			y: number,
			distAngles: number[],
			roundedRadius: number,
			physicsType?: string
		);
		constructor(
			ani: string | Ani | Q5.Image,
			x: number,
			y: number,
			sideLength: number,
			polygonName: string,
			roundedRadius?: number,
			physicsType?: string
		);

		/**
		 * Creates a new sprite with an overlap sensor instead of a collider.
		 * @param x horizontal position
		 * @param y vertical position
		 * @param w width of the sensor
		 * @param h height of the sensor
		 * @param physicsType physics type is DYNAMIC by default, can be
		 * STATIC or KINEMATIC
		 */
		static withSensor(x?: number, y?: number, w?: number, h?: number, physicsType?: string): Sprite;

		/**
		 * Creates a new sprite with an overlap sensor instead of a collider.
		 * @param x horizontal position
		 * @param y vertical position
		 * @param w width of the sensor
		 * @param h height of the sensor
		 * @param roundedRadius corner radius for a rounded box sensor
		 * @param physicsType physics type is DYNAMIC by default, can be
		 * STATIC or KINEMATIC
		 */
		static withSensor(
			x?: number,
			y?: number,
			w?: number,
			h?: number,
			roundedRadius?: number,
			physicsType?: string
		): Sprite;

		/**
		 * Creates a new sprite with a circle overlap sensor.
		 * @param x horizontal position
		 * @param y vertical position
		 * @param d diameter of the circle sensor
		 * @param physicsType physics type is DYNAMIC by default, can be
		 * STATIC or KINEMATIC
		 */
		static withSensor(x: number, y: number, d: number, physicsType?: string): Sprite;

		/**
		 * Creates a new sprite with a capsule overlap sensor.
		 * @param points array of two [x, y] points defining the capsule's endpoints
		 * @param roundedRadius the radius of the capsule's rounded ends
		 * @param physicsType physics type is DYNAMIC by default, can be
		 * STATIC or KINEMATIC
		 */
		static withSensor(points: [number, number][], roundedRadius: number, physicsType?: string): Sprite;

		/**
		 * Creates a new sprite with a chain overlap sensor defined by absolute vertex positions.
		 * If the first and last vertex are the same and the shape is convex, it becomes a polygon sensor.
		 * @param vertices array of [x, y] vertex positions
		 * @param physicsType physics type is DYNAMIC by default, can be STATIC or KINEMATIC
		 */
		static withSensor(vertices: [number, number][], physicsType?: string): Sprite;

		/**
		 * Creates a new sprite with a chain overlap sensor defined by relative vertex offsets from the sprite's position.
		 * @param x horizontal position
		 * @param y vertical position
		 * @param vertices array of relative [x, y] vertex offsets
		 * @param physicsType physics type is DYNAMIC by default, can be STATIC or KINEMATIC
		 */
		static withSensor(x: number, y: number, vertices: [number, number][], physicsType?: string): Sprite;

		/**
		 * Creates a new sprite with a chain overlap sensor defined by alternating segment lengths and angles.
		 * Each angle is relative to the previous segment's angle.
		 * If the last value is 5, the chain is closed into a loop.
		 * @param x horizontal position
		 * @param y vertical position
		 * @param distAngles alternating segment lengths and relative angles; append 5 to close the chain
		 * @param physicsType physics type is DYNAMIC by default, can be STATIC or KINEMATIC
		 */
		static withSensor(x: number, y: number, distAngles: number[], physicsType?: string): Sprite;

		/**
		 * Creates a new sprite with a rounded chain overlap sensor defined by alternating segment lengths and angles.
		 * Each angle is relative to the previous segment's angle.
		 * If the last value is 5, the chain is closed into a loop.
		 * @param x horizontal position
		 * @param y vertical position
		 * @param distAngles alternating segment lengths and relative angles; append 5 to close the chain
		 * @param roundedRadius the rounded radius of the chain's segments
		 * @param physicsType physics type is DYNAMIC by default, can be STATIC or KINEMATIC
		 */
		static withSensor(x: number, y: number, distAngles: number[], roundedRadius: number, physicsType?: string): Sprite;

		/**
		 * Creates a new sprite with a regular polygon overlap sensor.
		 * @param x horizontal position
		 * @param y vertical position
		 * @param sideLength the length of each side of the polygon
		 * @param polygonName 'triangle', 'square', 'pentagon', 'hexagon', 'septagon', or 'octagon'
		 * @param roundedRadius corner radius for a rounded polygon
		 * @param physicsType physics type is DYNAMIC by default, can be STATIC or KINEMATIC
		 */
		static withSensor(
			x: number,
			y: number,
			sideLength: number,
			polygonName: string,
			roundedRadius?: number,
			physicsType?: string
		): Sprite;

		static withSensor(
			ani: string | Ani | Q5.Image,
			x?: number,
			y?: number,
			w?: number,
			h?: number,
			physicsType?: string
		): Sprite;
		static withSensor(
			ani: string | Ani | Q5.Image,
			x?: number,
			y?: number,
			w?: number,
			h?: number,
			roundedRadius?: number,
			physicsType?: string
		): Sprite;
		static withSensor(ani: string | Ani | Q5.Image, x: number, y: number, d: number, physicsType?: string): Sprite;
		static withSensor(
			ani: string | Ani | Q5.Image,
			points: [number, number][],
			roundedRadius: number,
			physicsType?: string
		): Sprite;
		static withSensor(ani: string | Ani | Q5.Image, vertices: [number, number][], physicsType?: string): Sprite;
		static withSensor(
			ani: string | Ani | Q5.Image,
			x: number,
			y: number,
			vertices: [number, number][],
			physicsType?: string
		): Sprite;
		static withSensor(
			ani: string | Ani | Q5.Image,
			x: number,
			y: number,
			distAngles: number[],
			physicsType?: string
		): Sprite;
		static withSensor(
			ani: string | Ani | Q5.Image,
			x: number,
			y: number,
			distAngles: number[],
			roundedRadius: number,
			physicsType?: string
		): Sprite;
		static withSensor(
			ani: string | Ani | Q5.Image,
			x: number,
			y: number,
			sideLength: number,
			polygonName: string,
			roundedRadius?: number,
			physicsType?: string
		): Sprite;

		/**
		 * The physics type of the sprite, which determines how it interacts with
		 * other sprites in the physics simulation.
		 *
		 * It can be set to DYNAMIC/DYN, STATIC/STA, or KINEMATIC/KIN.
		 * @default "dynamic"
		 */
		get physics(): string;
		set physics(val: string);

		/**
		 * The physics type of the sprite, which determines how it interacts with
		 * other sprites in the physics simulation.
		 *
		 * It can be set to DYNAMIC/DYN, STATIC/STA, or KINEMATIC/KIN.
		 * @default "dynamic"
		 */
		get physicsType(): string;
		set physicsType(val: string);

		/**
		 * If true, the sprite's physics body is included in the physics simulation.
		 * @default true
		 */
		get physicsEnabled(): boolean;
		set physicsEnabled(val: boolean);

		/**
		 * Each sprite has a unique id number. Don't change it!
		 * They are useful for debugging.
		 */
		idNum: number;

		/**
		 * The Box2D body id for the sprite's physics body. Don't change it!
		 */
		bdID: b2BodyId;

		/**
		 * Groups the sprite belongs to.
		 * @default [allSprites]
		 */
		groups: Group[];

		/**
		 * Keys are the animation label, values are Ani objects.
		 */
		animations: Anis;

		/**
		 * Array of colliders that are part of the sprite's physics body.
		 */
		colliders: Collider[];

		/**
		 * Array of sensors that are part of the sprite's physics body.
		 * Sensors are used to detect overlaps without causing physical collisions.
		 */
		sensors: Sensor[];

		/**
		 * Joints that the sprite is attached to.
		 * @default []
		 */
		joints: Joint[];

		/**
		 * If set to true, q5play will record all changes to the sprite's
		 * properties in its `mod` array. Intended to be used to enable
		 * online multiplayer.
		 * @default undefined
		 */
		watch: boolean;

		/**
		 * Modification tracking object.
		 *
		 * It has sprite property number codes as keys,
		 * these correspond to the index of the property in the
		 * Sprite.props array, and boolean values, that
		 * indicate which properties were changed since the last frame.
		 *
		 * Useful for limiting the amount of sprite data sent in netcode
		 * to only the sprite properties that have been modified.
		 */
		mod: {};

		/**
		 * The horizontal position of the sprite.
		 */
		get x(): number;
		set x(val: number);

		/**
		 * The vertical position of the sprite.
		 */
		get y(): number;
		set y(val: number);

		/**
		 * The width of the sprite.
		 */
		get w(): number;
		set w(val: number);

		/**
		 * The height of the sprite.
		 */
		get h(): number;
		set h(val: number);

		/**
		 * The sprite's x position on the previous frame.
		 */
		prevX: number;

		/**
		 * The sprite's y position on the previous frame.
		 */
		prevY: number;

		/**
		 * The sprite's rotation on the previous frame.
		 */
		prevRotation: number;

		/**
		 * Text displayed at the center of the sprite.
		 * @default undefined
		 */
		text: string;

		/**
		 * Adds a collider to the sprite's physics body.
		 *
		 * It accepts parameters in a similar format to the Sprite
		 * constructor except the first two parameters are x and y offsets,
		 * the distance new collider should be from the center of the sprite.
		 *
		 * This function also recalculates the sprite's mass based on the
		 * size of the new collider added to it. However, it does not move
		 * the sprite's center of mass, which makes adding multiple colliders
		 * to a sprite easier.
		 *
		 * @param offsetX distance from the center of the sprite
		 * @param offsetY distance from the center of the sprite
		 * @param w width of the collider
		 * @param h height of the collider
		 * @param roundedRadius corner radius for a rounded box collider
		 */
		addCollider(offsetX: number, offsetY: number, w?: number, h?: number, roundedRadius?: number): void;

		/**
		 * Adds an overlap sensor to the sprite's physics body.
		 *
		 * Sensors can't displace or be displaced by colliders.
		 * Sensors don't have any mass or other physical properties.
		 * Sensors simply detect overlaps.
		 *
		 * This function accepts parameters in a similar format to the Sprite
		 * constructor except the first two parameters are x and y offsets,
		 * the relative distance the new sensor should be from the center of
		 * the sprite.
		 *
		 * @param offsetX distance from the center of the sprite
		 * @param offsetY distance from the center of the sprite
		 * @param w width of the collider
		 * @param h height of the collider
		 * @param roundedRadius corner radius for a rounded box sensor
		 */
		addSensor(offsetX: number, offsetY: number, w?: number, h?: number, roundedRadius?: number): void;

		/**
		 * Creates a contact mesh from the opaque pixels in the sprite's image, replacing
		 * its existing colliders or sensors. The image needs a transparent background.
		 *
		 * Since the physics simulator can only handle convex polygons
		 * with a maximum of 8 vertices, this function will automatically generate
		 * enough shapes to cover the opaque pixels in the image, at least 95% by default.
		 *
		 * The mesh replaces existing colliders, or existing sensors if the sprite
		 * has no colliders.
		 *
		 * @param {number} [minimumCoverage] the minimum coverage threshold, as a value
		 * between 0 and 1, 0.95 by default, or the amount of shapes to generate,
		 * as a whole number greater than or equal to 1
		 *
		 * @returns {Promise<number> | number} the number of shapes generated
		 */
		makeMesh(minimumCoverage?: number): Promise<number> | number;

		/**
		 * The mass of the sprite's physics body.
		 */
		get mass(): number;
		set mass(val: number);

		/**
		 * The center of mass of the sprite's physics body, the point at which
		 * the physics body is balanced and rotates around. By default it's the
		 * same as the sprite's position, but it can be changed with this setter.
		 */
		get centerOfMass(): { x: number; y: number };
		set centerOfMass(val: { x: number; y: number } | number[]);

		/**
		 * If true, the center of mass of the sprite's physics body is fixed to
		 * the sprite's [x, y] position.
		 *
		 * It prevents the center of mass from being recalculated (moved) when adding or
		 * removing colliders or sensors. Set it to false to allow dynamic center of mass
		 * recalculation.
		 * @default true
		 */
		get fixedCenterOfMass(): boolean;
		set fixedCenterOfMass(val: boolean);

		/**
		 * Recalculates the sprite's mass based on its current
		 * density and size.
		 */
		resetMass(): void;

		/**
		 * The angle of the sprite's rotation, not the direction it's moving.
		 *
		 * If angleMode is set to "degrees", the value will be returned in
		 * a range of -180 to 180.
		 * @default 0
		 */
		get rotation(): number;
		set rotation(val: number);

		/**
		 * Removes colliders from the sprite's physics body.
		 */
		deleteColliders(): void;

		/**
		 * Removes overlap sensors from the sprite's physics body.
		 */
		deleteSensors(): void;

		/**
		 * If true, a sprite is updated by q5play before each physics update.
		 * @default true
		 */
		get autoUpdate(): boolean;
		set autoUpdate(val: boolean);

		/**
		 * If true, a sprite is drawn by q5play after each physics update.
		 * @default true
		 */
		get autoDraw(): boolean;
		set autoDraw(val: boolean);

		/**
		 * Controls the ability for a sprite to "sleep".
		 *
		 * "Sleeping" sprites are not included in the physics simulation, a
		 * sprite starts "sleeping" when it stops moving and doesn't collide
		 * with anything that it wasn't already colliding with.
		 * @default true
		 */
		get allowSleeping(): boolean;
		set allowSleeping(val: boolean);

		/**
		 * The bounciness of the sprite's physics body.
		 * @default 0.2
		 */
		get bounciness(): number;
		set bounciness(val: number);

		/**
		 * The speed of the sprite's rotation in angles per frame.
		 * @default 0
		 */
		get rotationSpeed(): number;
		set rotationSpeed(val: number);

		/**
		 * Angular distance per physics update for the sprite's continuous orbit
		 * around its immediate parent group's centroid.
		 */
		get orbitSpeed(): number;
		set orbitSpeed(val: number);

		/**
		 * Whether the sprite rotates as it orbits.
		 */
		get orbitSpin(): boolean;
		set orbitSpin(val: boolean);

		/**
		 * The sprite's current fill color.
		 *
		 * By default sprites get a random color.
		 */
		get color(): Q5.Color;
		set color(val: string | Q5.Color);

		/**
		 * The sprite's current fill colour.
		 *
		 * By default sprites get a random color.
		 */
		get colour(): Q5.Color;
		set colour(val: string | Q5.Color);

		/**
		 * The sprite's current fill color.
		 *
		 * By default sprites get a random color.
		 */
		get fill(): Q5.Color;
		set fill(val: string | Q5.Color);

		/**
		 * The sprite's stroke color.
		 */
		get stroke(): Q5.Color;
		set stroke(val: string | Q5.Color);

		/**
		 * The sprite's stroke weight, the thickness of its outline.
		 */
		get strokeWeight(): number;
		set strokeWeight(val: number);

		/**
		 * The sprite's text fill color. Black by default.
		 * @default black (#000000)
		 */
		get textFill(): Q5.Color;
		set textFill(val: Q5.Color);

		/**
		 * The sprite's text size, the sketch's current textSize by default.
		 */
		get textSize(): number;
		set textSize(val: number);

		/**
		 * The sprite's text stroke color.
		 * No stroke by default, does not inherit from the sketch's stroke color.
		 * @default undefined
		 */
		get textStroke(): Q5.Color;
		set textStroke(val: string | Q5.Color);

		/**
		 * The sprite's text stroke weight, the thickness of its outline.
		 * No stroke by default, does not inherit from the sketch's stroke weight.
		 * @default undefined
		 */
		get textStrokeWeight(): number;
		set textStrokeWeight(val: number);

		/**
		 * The tile character that represents the sprite in a tile map.
		 */
		get tile(): string;
		set tile(val: string);

		/**
		 * A bearing indicates the direction that needs to be followed to
		 * reach a destination.
		 *
		 * Setting a sprite's bearing doesn't do anything by itself.
		 * You can apply a force to the sprite at its bearing angle
		 * using the `applyForce` function.
		 */
		get bearing(): number;
		set bearing(val: number);

		/**
		 * If true, outlines of the sprite's colliders and sensors will be drawn.
		 * @default false
		 */
		get debug(): boolean;
		set debug(val: boolean);

		/**
		 * The density of the sprite's physics body.
		 * @default 1
		 */
		get density(): number;
		set density(val: number);

		/**
		 * The angle of the sprite's movement.
		 *
		 * Can be set with directional strings like "up", "down", "left", "right",
		 * "upRight", "upLeft", "downRight", and "downLeft". The setter's input parser ignores
		 * capitalization, spaces, underscores, dashes, and cardinal direction word order.
		 * @default 0 ("right")
		 */
		get direction(): number;
		set direction(val: number | string);

		/**
		 * The amount of resistance a sprite has to being moved.
		 * @default 0
		 */
		get drag(): number;
		set drag(val: number);

		/**
		 * Displays the sprite.
		 *
		 * This function is called automatically at the end of each
		 * sketch `draw` function call but it can also be run
		 * by users to customize the order sprites are drawn in relation
		 * to other stuff drawn on the canvas. Also see the sprite.layer
		 * property.
		 *
		 * A sprite's draw function can be overridden with a
		 * custom draw function, inside this function (0, 0) is the center of
		 * the sprite.
		 */
		get draw(): Function;
		set draw(val: Function);

		/**
		 * The amount the sprite's colliders resist moving
		 * when rubbing against other colliders.
		 * @default 0.5
		 */
		get friction(): number;
		set friction(val: number);

		/**
		 * The sprite's heading. This is a string that can be set to
		 * "up", "down", "left", "right", "upRight", "upLeft", "downRight"
		 *
		 * The setter's input parser ignores capitalization, spaces,
		 * underscores, dashes, and cardinal direction word order.
		 * @default undefined
		 */
		get heading(): string;
		set heading(val: string);

		/**
		 * Set this to true if the sprite goes really fast to prevent
		 * inaccurate physics simulation.
		 * @default false
		 */
		get isSuperFast(): boolean;
		set isSuperFast(val: boolean);

		/**
		 * Sprites with higher layer values are drawn on top of
		 * sprites with lower layer values.
		 *
		 * Because canvas rendering overlays new elements onto previous ones,
		 * sprites drawn first end up in the background, while
		 * sprites drawn later appear in the foreground.
		 *
		 * By default, sprites are drawn in the order they were created.
		 */
		get layer(): number;
		set layer(val: number);

		/**
		 * When the physics simulation is progressed in `world.physicsUpdate`,
		 * each sprite's life is decreased by `world.timeScale`.
		 *
		 * If life becomes less than or equal to 0, the sprite will
		 * be removed.
		 * @default Infinity
		 */
		get life(): number;
		set life(val: number);

		/**
		 * The sprite's opacity. 0 is transparent, 1 is opaque.
		 * @default 1
		 */
		get opacity(): number;
		set opacity(val: number);

		/**
		 * The sprite's x position on the previous frame.
		 * Alias for sprite.prevX.
		 */
		get previousX(): number;

		/**
		 * The sprite's y position on the previous frame.
		 * Alias for sprite.prevY.
		 */
		get previousY(): number;

		/**
		 * The sprite's rotation on the previous frame.
		 * Alias for sprite.prevRotation.
		 */
		get previousRotation(): number;

		/**
		 * If true, q5play will draw sprites at integer pixel precision.
		 *
		 * This is useful for making retro games.
		 *
		 * By default q5play draws sprites with subpixel rendering.
		 * @default false
		 */
		get pixelPerfect(): boolean;
		set pixelPerfect(val: boolean);

		/**
		 * If the sprite has been deleted from the world.
		 * @default false
		 */
		get deleted(): boolean;
		set deleted(val: boolean);

		/**
		 * Simulates friction that slows down a sprite rolling on another sprite,
		 * like a soccer ball rolling to a stop on high grass.
		 * @default 0
		 */
		get rollingResistance(): number;
		set rollingResistance(val: number);

		/**
		 * The amount the sprite resists rotating.
		 * @default 0
		 */
		get rotationDrag(): number;
		set rotationDrag(val: number);

		/**
		 * If true, the sprite can not rotate.
		 * @default false
		 */
		get rotationLock(): boolean;
		set rotationLock(val: boolean);

		/**
		 * Horizontal and vertical scale of the sprite.
		 *
		 * Components can be negative to flip/mirror the sprite on an axis.
		 *
		 * The `valueOf` function for `sprite.scale` returns the scale as a
		 * number. This enables users to do things like `sprite.scale *= 2`
		 * to double the sprite's scale.
		 * @default {x: 1, y: 1}
		 */
		get scale(): number | { x: number; y: number };
		set scale(val: number | number[] | { x: number; y: number });

		/**
		 * Scales the the sprite.
		 *
		 * Components can be negative to flip/mirror the sprite on an axis.
		 *
		 * @param x horizontal scale factor or uniform scale factor for both axes
		 * @param y vertical scale factor
		 */
		scaleBy(x: number, y?: number): void;

		/**
		 * Wake a sprite up or put it to sleep.
		 *
		 * "Sleeping" sprites are not included in the physics simulation, a
		 * sprite starts "sleeping" when it stops moving and doesn't collide
		 * with anything that it wasn't already colliding with.
		 * @default true
		 */
		get sleeping(): boolean;
		set sleeping(val: boolean);

		/**
		 * The minimum speed (in m/s) at which the sprite must be moving
		 * before it is considered awake.
		 */
		get sleepThreshold(): number;
		set sleepThreshold(val: number);

		/**
		 * The sprite's speed.
		 *
		 * Setting speed to a negative value will make the sprite move
		 * 180 degrees opposite of its current direction angle.
		 * @default 0
		 */
		get speed(): number;
		set speed(val: number);

		/**
		 * Efficiently sets the sprite's speed and direction at the same time.
		 * @param speed
		 * @param direction
		 */
		setSpeedAndDirection(speed: number, direction: number): void;

		/**
		 * The sprite's speed along the surface of its collider(s),
		 * like a conveyor belt.
		 * Requires friction to be greater than 1 to have an effect.
		 * @default 0
		 */
		get surfaceSpeed(): number;
		set surfaceSpeed(val: number);

		/**
		 * Tint color applied to the sprite when drawn.
		 *
		 * Note that this is not good for performance, you should probably
		 * pre-render the effect if you want to use it a lot.
		 * @default undefined
		 */
		get tint(): Q5.Color;
		set tint(val: Q5.Color);

		/**
		 * If true the sprite is shown, if set to false the sprite is hidden.
		 *
		 * Becomes null when the sprite is off screen but will be drawn and
		 * set to true again if it goes back on screen.
		 * @default true
		 */
		get visible(): boolean;
		set visible(val: boolean);

		/**
		 * Gets the sprite's position as a readonly object {x, y} which
		 * won't be updated if the sprite moves. Useful for saving
		 * the sprite's position at a specific moment in time.
		 */
		get pos(): { x: number; y: number };

		/**
		 * The sprite's position vector.
		 */
		set pos(val: number[] | { x: number; y: number });

		/**
		 * The sprite's position vector.
		 */
		get position(): Q5.Vector;
		set position(val: number[] | { x: number; y: number });

		/**
		 * The sprite's absolute position on the canvas.
		 * @readonly
		 */
		get canvasPos(): any;

		/**
		 * Half the width of the sprite.
		 */
		get hw(): number;
		set hw(val: number);

		/**
		 * The width of the sprite.
		 */
		get width(): number;
		set width(val: number);

		/**
		 * Half the width of the sprite.
		 */
		get halfWidth(): number;
		set halfWidth(val: number);

		/**
		 * Half the height of the sprite.
		 */
		get hh(): number;
		set hh(val: number);

		/**
		 * The height of the sprite.
		 */
		get height(): number;
		set height(val: number);

		/**
		 * Half the height of the sprite.
		 */
		get halfHeight(): number;
		set halfHeight(val: number);

		/**
		 * The diameter of a circular sprite.
		 */
		get d(): number;
		set d(val: number);

		/**
		 * The diameter of a circular sprite.
		 */
		get diameter(): number;
		set diameter(val: number);

		/**
		 * The radius of a circular sprite.
		 */
		get r(): number;
		set r(val: number);

		/**
		 * The radius of a circular sprite.
		 */
		get radius(): number;
		set radius(val: number);

		/**
		 * Runs before each physics update by default.
		 *
		 * Set this to a custom function that handles input, directs sprite movement,
		 * and performs other tasks that should run before the physics update.
		 *
		 * Optionally, users can run this function manually in q5play's `update`
		 * function.
		 */
		get update(): Function;
		set update(val: Function);

		/**
		 * The sprite's velocity vector {x, y}
		 * @default {x: 0, y: 0}
		 */
		get vel(): Q5.Vector;
		set vel(val: number[] | { x: number; y: number } | Q5.Vector);

		/**
		 * The sprite's velocity vector {x, y}
		 * @default {x: 0, y: 0}
		 */
		get velocity(): Q5.Vector;
		set velocity(val: number[] | { x: number; y: number } | Q5.Vector);

		/**
		 * Whether the sprite can be grabbed by a pointer.
		 */
		get grabbable(): boolean;
		set grabbable(val: boolean);

		/**
		 * A ratio that defines how much the sprite is affected by gravity.
		 * @default 1
		 */
		get gravityScale(): number;
		set gravityScale(val: number);

		/**
		 * If this function is given a force amount, the force is applied
		 * at the angle of the sprite's current bearing. Force can
		 * also be given as a vector.
		 *
		 * @param amount
		 * @param origin The point the force is applied from, relative to the sprite's center of mass. Accepts an object with `x` and `y` properties. If not given, the force is applied at the center of mass.
		 */
		/**
		 * Applies a force to the sprite.
		 *
		 * - If the first argument is a number, it is treated as a force magnitude
		 *   applied at the sprite's current bearing.
		 * - If the first argument is an object, it is treated
		 *   as a force vector `{x, y}`.
		 *
		 * The optional `origin` is the point (relative to the sprite's center)
		 * where the force is applied. `origin` accepts an object with `x` and
		 * `y` properties. Arrays are not accepted for input args.
		 */
		/**
		 * Applies a force magnitude at the sprite's current bearing.
		 * @param amount force magnitude
		 * @param origin point (relative to the sprite) where the force is applied. Accepts an object with `x` and `y` properties.
		 */
		applyForce(amount: number, origin?: number[] | { x: number; y: number }): void;

		/**
		 * Applies a force vector to the sprite.
		 * @param force force vector as an object with `x` and `y` properties or array of [x, y]
		 * @param origin point (relative to the sprite) where the force is applied. Accepts an object with `x` and `y` properties.
		 */
		applyForce(force: number[] | { x: number; y: number }, origin?: number[] | { x: number; y: number }): void;

		/**
		 * Applies a force that's scaled to the sprite's mass.
		 *
		 * @param amount
		 * @param n The point the force is applied from, relative to the sprite's center of mass. Accepts an object with `x` and `y` properties. If not given, the force is applied at the center of mass.
		 */
		/**
		 * Applies a force scaled to the sprite's mass.
		 *
		 * See `applyForce` for argument forms. Arrays are not accepted for input args.
		 */
		/**
		 * Applies a force scaled to the sprite's mass using a magnitude.
		 * @param amount force magnitude
		 * @param origin point (relative to the sprite) where the force is applied. Accepts an object with `x` and `y` properties.
		 */
		applyForceScaled(amount: number, origin?: number[] | { x: number; y: number }): void;

		/**
		 * Applies a force scaled to the sprite's mass using a vector.
		 * @param force force vector as an object with `x` and `y` properties
		 * @param origin point (relative to the sprite) where the force is applied. Accepts an object with `x` and `y` properties.
		 */
		applyForceScaled(force: number[] | { x: number; y: number }, origin?: number[] | { x: number; y: number }): void;

		/**
		 * Applies wind force to the sprite.
		 * @param strength the strength of the wind
		 * @param angle the angle the wind is blowing at
		 * @param drag the force that opposes the relative velocity
		 * @param lift the force that is perpendicular to the relative velocity
		 */
		applyWind(strength: number, angle: number, drag?: number, lift?: number): void;

		/**
		 * Applies buoyancy to the sprite's colliders.
		 * @param fluidPosition point on the fluid surface
		 * @param fluidNormal unit surface normal pointing out of the fluid; defaults to [0, -1] (up)
		 * @param fluidVelocity fluid velocity; defaults to [0, 0]
		 * @param angularDrag angular drag coefficient in 1/s; defaults to 0.5
		 * @param linearDrag linear drag coefficient in 1/s; defaults to 0.5
		 * @param density fluid density; defaults to 1
		 */
		applyBuoyancy(
			fluidPosition: number[] | { x: number; y: number },
			fluidNormal?: number[] | { x: number; y: number },
			fluidVelocity?: number[] | { x: number; y: number },
			angularDrag?: number,
			linearDrag?: number,
			density?: number
		): void;

		/**
		 * Applies a force to the sprite's center of mass attracting it to
		 * the given position.
		 * @param x x coordinate
		 * @param y y coordinate
		 * @param force
		 */
		attractTo(x: number, y: number, force?: number): void;

		/**
		 * Applies a force to the sprite's center of mass attracting it to
		 * the given position.
		 * @param pos object with x and y properties
		 * @param force
		 */
		attractTo(pos: { x: number; y: number }, force?: number): void;

		/**
		 * Applies a force to the sprite's center of mass repelling it from
		 * the given position.
		 * @param x x coordinate
		 * @param y y coordinate
		 * @param force
		 */
		repelFrom(x: number, y: number, force?: number): void;

		/**
		 * Applies a force to the sprite's center of mass repelling it from
		 * the given position.
		 * @param pos object with x and y properties
		 * @param force
		 */
		repelFrom(pos: { x: number; y: number }, force?: number): void;

		/**
		 * Apply a torque on the sprite's physics body.
		 * Torque is the force that causes rotation.
		 * A positive torque will rotate the sprite clockwise.
		 * A negative torque will rotate the sprite counter-clockwise.
		 *
		 * This function is the rotational equivalent of applyForce().
		 * It will not imperatively set the sprite's rotation.
		 *
		 * @param torque
		 */
		applyTorque(torque: any): void;

		/**
		 * Attempts to move the sprite to a destination at a constant speed
		 * and stops the sprite if it reaches the destination.
		 *
		 * The destination check is deferred until the sprite is estimated to be
		 * at the target position, based on `world.physicsTime`.
		 *
		 * @param x destination x, or `null` to only move on the y-axis
		 * @param y destination y, or `null` to only move on the x-axis
		 * @param speed movement speed in pixels per frame, defaults to the sprite's current speed or 1
		 * @returns a lazy thenable that resolves `true` if the sprite reached the
		 * destination, or `false` if it didn't.
		 */
		moveTo(x: number | null, y: number | null, speed?: number): PromiseLike<boolean>;

		/**
		 * Attempts to move the sprite to a destination at a constant speed
		 * and stops the sprite if it reaches the destination.
		 *
		 * @param pos destination object with x and y properties
		 * @param speed movement speed in pixels per frame, defaults to the sprite's current speed or 1
		 * @returns a lazy thenable that resolves `true` if the sprite reached the
		 * destination, or `false` if it didn't.
		 */
		moveTo(pos: { x: number | null; y: number | null }, speed?: number): PromiseLike<boolean>;

		/**
		 * Moves the sprite towards a position at a percentage of the distance
		 * between itself and the destination.
		 *
		 * @param x destination x, or `null` to only move on the y-axis
		 * @param y destination y, or `null` to only move on the x-axis
		 * @param tracking percent of the distance to move towards the destination as a 0-1 value, default is 0.1 (10% tracking)
		 */
		moveTowards(x: number | null, y: number | null, tracking?: number): void;

		/**
		 * Moves the sprite towards a position at a percentage of the distance
		 * between itself and the destination.
		 *
		 * @param pos destination object with x and y properties
		 * @param tracking percent of the distance to move towards the destination as a 0-1 value, default is 0.1 (10% tracking)
		 */
		moveTowards(pos: { x: number | null; y: number | null }, tracking?: number): void;

		/**
		 * Rotates the sprite to a target angle at a constant speed,
		 * stopping if it arrives.
		 *
		 * The destination check is deferred until the sprite is estimated to be
		 * at the target angle, based on `world.physicsTime`.
		 *
		 * @param angle target rotation angle
		 * @param speed rotation speed in degrees (or radians) per frame, defaults to the sprite's current rotationSpeed or 1
		 * @returns a lazy thenable that resolves `true` if the sprite reached the
		 * target angle, or `false` if it didn't.
		 */
		rotateTo(angle: number, speed?: number): PromiseLike<boolean>;

		/**
		 * Rotates the sprite to face a position at a constant speed,
		 * stopping if it arrives.
		 *
		 * @param pos object with x and y properties
		 * @param speed rotation speed in degrees (or radians) per frame, defaults to the sprite's current rotationSpeed or 1
		 * @param facing rotation angle the sprite should be at when "facing" the position, default is 0
		 * @returns a lazy thenable that resolves `true` if the sprite reached the
		 * target angle, or `false` if it didn't.
		 */
		rotateTo(pos: { x: number; y: number }, speed?: number, facing?: number): PromiseLike<boolean>;

		/**
		 * Rotates the sprite by the smallest angular distance to a target angle
		 * at a constant speed, stopping when it arrives.
		 *
		 * @param angle target rotation angle
		 * @param speed absolute rotation per frame, defaults to the sprite's current rotationSpeed or 1
		 * @returns a lazy thenable that resolves `true` if the sprite reached the
		 * target angle, or `false` if it didn't.
		 */
		rotateMinTo(angle: number, speed?: number): PromiseLike<boolean>;

		/**
		 * Rotates the sprite by the smallest angular distance to face a position
		 * at a constant speed, stopping when it arrives.
		 *
		 * @param pos object with x and y properties
		 * @param speed absolute rotation per frame, defaults to the sprite's current rotationSpeed or 1
		 * @param facing rotation angle the sprite should be at when "facing" the position, default is 0
		 * @returns a lazy thenable that resolves `true` if the sprite reached the
		 * target angle, or `false` if it didn't.
		 */
		rotateMinTo(pos: { x: number; y: number }, speed?: number, facing?: number): PromiseLike<boolean>;

		/**
		 * Rotates the sprite towards an angle.
		 *
		 * @param angle angle in degrees
		 * @param tracking percent of the distance to rotate on each frame towards the target angle, default is 0.1 (10%)
		 */
		rotateTowards(angle: number, tracking?: number): void;

		/**
		 * Rotates the sprite towards a position.
		 *
		 * @param pos object with x and y properties
		 * @param tracking percent of the distance to rotate on each frame towards the target position, default is 0.1 (10%)
		 * @param facing rotation angle the sprite should be at when "facing" the position, default is 0
		 */
		rotateTowards(pos: { x: number; y: number }, tracking?: number, facing?: number): void;

		/**
		 * Applies an orbital force around the parent group's centroid.
		 * Unlike `orbitSpeed`, this applies force rather than setting velocity,
		 * so collisions and other forces can pull the sprite off its orbit.
		 * Only dynamic sprites are affected, and rotation is left alone.
		 *
		 * @param rate target angular distance per physics update
		 * @param maxForce maximum force applied to the sprite, 20 by default
		 */
		applyOrbit(rate?: number, maxForce?: number): void;

		/**
		 * Orbits the sprite by a specific angle around its parent group's centroid
		 * at the given speed, then stops.
		 *
		 * @param angle total angular distance to orbit by
		 * @param speed angular distance to orbit per physics update
		 * @param spin if true the sprite rotates along with the orbit, default is false
		 * @returns a lazy thenable that resolves true if the sprite completed the orbit
		 */
		orbit(angle: number, speed?: number, spin?: boolean): PromiseLike<boolean>;

		/**
		 * Finds the angle from this sprite to the given position.
		 *
		 * Equivalent to `atan2(y - sprite.y, x - sprite.x) + facing`.
		 * Returns the sprite's current rotation if the position is within 0.01 pixels.
		 *
		 * Can be used to set the direction of a sprite so it moves toward a position.
		 *
		 * @param x x coordinate
		 * @param y y coordinate
		 * @param facing offset angle added to the result, default is 0
		 * @returns angle to the position
		 */
		angleTo(x: number, y: number, facing?: number): number;
		/**
		 * Finds the angle from this sprite to the given position.
		 *
		 * @param pos object with x and y properties
		 * @param facing offset angle added to the result, default is 0
		 * @returns angle to the position
		 */
		angleTo(pos: { x: number; y: number }, facing?: number): number;

		/**
		 * Finds the minimum angular distance the sprite would need to rotate
		 * to face a position, taking into account the sprite's current rotation.
		 *
		 * Useful for `rotateTowards`-style logic where you need the signed delta
		 * rather than an absolute target angle.
		 *
		 * @param x x coordinate
		 * @param y y coordinate
		 * @param facing offset angle, default is 0
		 * @returns the minimum angular distance to face the position
		 */
		angleDistTo(x: number, y: number, facing?: number): number;

		/**
		 * Finds the minimum angular distance the sprite would need to rotate
		 * to face a position, taking into account the sprite's current rotation.
		 *
		 * @param pos object with x and y properties
		 * @param facing offset angle, default is 0
		 * @returns the minimum angular distance to face the position
		 */
		angleDistTo(pos: { x: number; y: number }, facing?: number): number;

		/**
		 * Moves and rotates a sprite's physics body towards a target transform
		 * at a percentage of the distance on each frame.
		 *
		 * Uses Box2D's `b2Body_SetTargetTransform` for maximum efficiency
		 * compared to using `moveTowards` and `rotateTowards` separately.
		 *
		 * @param x destination x
		 * @param y destination y
		 * @param rotation target rotation angle
		 * @param tracking percent of the distance to move towards the target as a 0-1 value, default is 0.1 (10% tracking)
		 */
		transformTowards(x: number, y: number, rotation?: number, tracking?: number): void;

		/**
		 * Moves and rotates a sprite's physics body towards a target transform
		 * at a percentage of the distance on each frame.
		 *
		 * @param pos destination object with x and y properties
		 * @param rotation target rotation angle
		 * @param tracking percent of the distance to move towards the target as a 0-1 value, default is 0.1 (10% tracking)
		 */
		transformTowards(pos: { x: number; y: number }, rotation?: number, tracking?: number): void;

		/**
		 * Deletes the Sprite from the sketch and all the groups it
		 * belongs to.
		 *
		 * When a sprite is deleted it will not be drawn or updated anymore.
		 * If it has a physics body, it will be deleted from the physics simulation.
		 *
		 * There's no way to undo this operation. If you want to hide a
		 * sprite use `sprite.visible = false` instead.
		 */
		delete(): void;

		/**
		 * Returns the sprite's unique identifier `sprite.idNum`.
		 * @returns the sprite's id
		 */
		toString(): string;

		/**
		 * Returns true on the first frame that the sprite collides with the
		 * target sprite or group.
		 *
		 * Custom collision event handling can be done by using this function
		 * in an if statement or adding a callback as the second parameter.
		 *
		 * @param target
		 * @param callback
		 */
		collides(target: Sprite | Group, callback?: Function): boolean;

		/**
		 * Returns a truthy value while the sprite is colliding with the
		 * target sprite or group. The value is the number of frames that
		 * the sprite has been colliding with the target.
		 *
		 * @param target
		 * @param callback
		 * @return {Number} frames
		 */
		colliding(target: Sprite | Group, callback?: Function): number;

		/**
		 * Returns true on the first frame that the sprite no longer overlaps
		 * with the target sprite or group.
		 *
		 * @param target
		 * @param callback
		 * @return {Boolean}
		 */
		collided(target: Sprite | Group, callback?: Function): boolean;

		/**
		 * Returns true on the first frame that the sprite overlaps with the
		 * target sprite or group.
		 *
		 * Custom overlap event handling can be done by using this function
		 * in an if statement or adding a callback as the second parameter.
		 *
		 * @param target
		 * @param callback
		 */
		overlaps(target: Sprite | Group, callback?: Function): boolean;

		/**
		 * Returns a truthy value while the sprite is overlapping with the
		 * target sprite or group. The value returned is the number of
		 * frames the sprite has been overlapping with the target.
		 *
		 * @param target
		 * @param callback
		 * @return {Number} frames
		 */
		overlapping(target: Sprite | Group, callback?: Function): number;

		/**
		 * Returns true on the first frame that the sprite no longer overlaps
		 * with the target sprite or group.
		 *
		 * @param target
		 * @param callback
		 * @return {Boolean}
		 */
		overlapped(target: Sprite | Group, callback?: Function): boolean;

		/**
		 * Sets a pass through contact relationship between the sprite
		 * and a target sprite or group.
		 * @param target
		 */
		pass(target: Sprite | Group): void;

		/**
		 * Sets a pass through contact relationship between the sprite
		 * and a target sprite or group.
		 * @param target
		 */
		passes(target: Sprite | Group): void;

		/**
		 * Creates overlap sensors that are the same size as the sprite's
		 * colliders. If you'd like to add more sensors to a sprite, use the
		 * `addSensor` function.
		 *
		 * Used internally if a sprite overlap detection
		 * function is called but the sprite has no overlap sensors.
		 */
		addDefaultSensors(): void;

		/**
		 * Returns the distance to another sprite, the mouse, a touch pointer,
		 * or any other object with x and y properties. Uses q5's `dist` function.
		 * @param x
		 * @param y
		 * @returns distance
		 */
		distTo(x: number, y: number): number;

		/**
		 * Returns the distance to another sprite, the mouse, a touch pointer,
		 * or any other object with x and y properties. Uses q5's `dist` function.
		 * @param pos object with x and y properties
		 * @returns distance
		 */
		distTo(pos: { x: number; y: number }): number;

		/**
		 * Returns the distance to another sprite, the mouse, a touch pointer,
		 * or any other object with x and y properties. Uses q5's `dist` function.
		 * @param x
		 * @param y
		 * @returns distance
		 */
		distanceTo(x: number, y: number): number;

		/**
		 * Returns the distance to another sprite, the mouse, a touch pointer,
		 * or any other object with x and y properties. Uses q5's `dist` function.
		 * @param pos object with x and y properties
		 * @returns distance
		 */
		distanceTo(pos: { x: number; y: number }): number;
	}

	class Ani extends Array<Q5.Image> {
		/**
		 * Ani objects are an array of images
		 * that can be displayed by a Visual or Sprite.
		 *
		 * @param args the frames of the animation
		 */
		constructor(...args: Q5.Image[]);

		/**
		 * The name of the animation
		 */
		name: string;
		targetFrame: number;

		/**
		 * The distance from the sprite or visual's position
		 * that the animation is drawn at.
		 * @prop {Number} x horizontal offset
		 * @prop {Number} y vertical offset
		 */
		offset: { x: number; y: number };

		/**
		 * True if the animation is currently playing.
		 * @default true
		 */
		playing: boolean;

		/**
		 * Animation visibility.
		 * @default true
		 */
		visible: boolean;

		/**
		 * If set to false the animation will stop after reaching the last frame
		 * @default true
		 */
		looping: boolean;

		/**
		 * Ends the loop on frame 0 instead of the last frame.
		 * This is useful for animations that are symmetric.
		 * For example a walking cycle where the first frame is the
		 * same as the last frame.
		 * @default false
		 */
		endOnFirstFrame: boolean;

		/**
		 * True if frame changed during the last draw cycle
		 */
		frameChanged: boolean;
		onComplete: any;
		onChange: any;
		rotation: any;
		spriteSheet: any;

		/**
		 * The index of the current frame that the animation is on.
		 */
		get frame(): number;
		set frame(val: number);

		/**
		 * Delay between frames in number of draw cycles.
		 * If set to 4 the framerate of the animation would be the
		 * sketch framerate divided by 4 (60fps = 15fps)
		 * @default 4
		 */
		get frameDelay(): number;
		set frameDelay(val: number);

		/**
		 * The animation's scale.
		 *
		 * Can be set to a number to scale both x and y
		 * or an object with x and/or y properties.
		 * @default 1
		 */
		get scale(): number | { x: number; y: number };
		set scale(val: number | { x: number; y: number });

		/**
		 * Make a copy of the animation, with its own playback state,
		 * independent of the original animation.
		 * @return {Ani}
		 */
		clone(): Ani;

		/**
		 * Updates the animation's playback state. This is called automatically
		 */
		update(): void;

		/**
		 * Plays the animation, starting from the specified frame.
		 *
		 * @returns [Promise] a promise that resolves when the animation completes
		 */
		play(frame: any): Promise<any>;

		/**
		 * Pauses the animation.
		 */
		pause(frame: any): void;

		/**
		 * Stops the animation. Alt for pause.
		 */
		stop(frame: any): void;

		/**
		 * Plays the animation backwards.
		 * Equivalent to ani.goToFrame(0)
		 *
		 * @returns [Promise] a promise that resolves when the animation completes
		 * rewinding
		 */
		rewind(): Promise<any>;

		/**
		 * Plays the animation forwards and loops it.
		 */
		loop(): void;

		/**
		 * Prevents the animation from looping
		 */
		noLoop(): void;

		/**
		 * Goes to the next frame and stops.
		 */
		nextFrame(): void;

		/**
		 * Goes to the previous frame and stops.
		 */
		previousFrame(): void;

		/**
		 * Plays the animation forward or backward toward a target frame.
		 *
		 * @param toFrame Frame number destination (starts from 0)
		 * @returns [Promise] a promise that resolves when the animation completes
		 */
		goToFrame(toFrame: number): Promise<any>;

		/**
		 * The index of the last frame. Read only.
		 */
		get lastFrame(): number;

		/**
		 * The current frame as Q5.Image. Read only.
		 */
		get frameImage(): Q5.Image;

		/**
		 * Width of the animation's current frame.
		 */
		get w(): number;

		/**
		 * Width of the animation's current frame.
		 */
		get width(): number;
		get defaultWidth(): any;

		/**
		 * Height of the animation's current frame.
		 */
		get h(): number;

		/**
		 * Height of the animation's current frame.
		 */
		get height(): number;
		get defaultHeight(): any;
	}

	/**
	 * Stores animations.
	 *
	 * Used internally to create `sprite.anis` and `group.anis`.
	 *
	 * In instances of this class, the keys are animation names,
	 * values are Ani objects.
	 */
	class Anis {
		frameDelay: number;
		offset: { x: number; y: number };
		scale: number | { x: number; y: number };
		looping: boolean;
		playing: boolean;

		/**
		 * Cuts sprite sheet frames into separate images, instead of rendering
		 * sections of the sprite sheet.
		 *
		 * Avoids edge bleeding artifacts caused by rotation and scaling,
		 * but uses more memory and may cause longer load times.
		 */
		cutFrames: boolean;
		
		endOnFirstFrame: boolean;
		w: number;
		width: number;
		h: number;
		height: number;

		/**
		 * Frame size of the animations in the collection, in the format "WIDTHxHEIGHT", for example "32x32".
		 */
		frameSize: string;

		/**
		 * The sprite sheet image used by the animations in the collection.
		 */
		spriteSheet: Q5.Image;
	}

	/**
	 * A collection of and blueprint for Visual objects
	 * that store an image or animation(s)
	 * which can be displayed with respect to the camera.
	*/
	class Visuals<T extends Visual = Visual> extends Array<T> {
		/**
		 * Draws the visuals on the canvas.
		 */
		draw(): void;

		/**
		 * Current image.
		 */
		img: Q5.Image;

		/**
		 * Current animation.
		 */
		ani: Ani;

		/**
		 * Stores animations.
		 * Keys are the animation label, values are Ani objects
		 */
		get anis(): Anis;

		/**
		 * Creates a new visual and adds it to the visuals collection.
		 */
		Visual: typeof Visual;

		/**
		 * Adds an animation to the Group or Visuals array.
		 *
		 * @param spriteSheetURL the URL of the sprite sheet image
		 * @param frameCount the number of frames in the sprite sheet
		 * @returns A promise that fulfills when the animation is loaded
		 */
		addAni(spriteSheetURL: string, frameCount: number): Promise<void>;

		/**
		 * Add multiple animations to the Group or Visuals array.
		 *
		 * @param atlases an object with animation names as keys and
		 * an animation or animation atlas as values
		 * @returns A promise that fulfills when the animations are loaded
		 */
		addAnis(atlases: {}): Promise<void>;

		/**
		 * Add multiple animations to the Group or Visuals array.
		 *
		 * @param spriteSheetURL the URL of the sprite sheet image
		 * @param atlases an object with animation names as keys and
		 * an animation or animation atlas as values
		 * @returns A promise that fulfills when the animations are loaded
		 */
		addAnis(spriteSheetURL: string, atlases: {}): Promise<void>;

		/**
		 * Add multiple animations to the Group or Visuals array.
		 *
		 * @param spriteSheetURL the URL of the sprite sheet image
		 * @param frameSize the size of each frame in the sprite sheet in the format "WIDTHxHEIGHT" (example: "32x32")
		 * @param atlases an object with animation names as keys and
		 * an animation or animation atlas as values
		 * @returns A promise that fulfills when the animations are loaded
		 */
		addAnis(spriteSheetURL: string, frameSize: string, atlases: {}): Promise<void>;

		/**
		 * Detects when visuals go outside the given culling boundary,
		 * relative to the camera.
		 * @param top top bound or boundary range
		 * @param bottom bottom bound
		 * @param left left bound
		 * @param right right bound
		 * @param cb the function to be run when a visual is culled,
		 * it's given the visual being culled, if no callback is given then the visual's life is set to 0
		 * @return {Number} the number of visuals culled
		 */
		cull(top?: number, bottom?: number, left?: number, right?: number, cb?: Function): number;

		/**
		 * The tile character that represents the Visuals or Group in a tile map.
		 */
		tile: string;

		/**
		 * Adds sprites to the group based on a tile map.
		 * Groups with `joinTiles` enabled combine matching tiles into sprites
		 * with horizontal-run colliders.
		 *
		 * @param tiles
		 * @param x x coordinate of the top left corner of the tile map, default is -colWidth * longest row / 2
		 * @param y y coordinate of the top left corner of the tile map, default is -rowHeight * number of rows / 2
		 * @param colWidth column width including spacing, default is the width of the first tile
		 * @param rowHeight row height including spacing, default is the height of the first tile
		 */
		addTiles(tiles: string | string[], x?: number, y?: number, colWidth?: number, rowHeight?: number): void;
	}

	/**
	 * A Group is a collection of and blueprint for
	 * sprites with similar traits and behaviors.
	 */
	class Group extends Visuals<Sprite> {
		/**
		 * A Group is a collection of and blueprint for
		 * sprites with similar traits and behaviors.
		 *
		 * Group extends Visuals which extends Array,
		 * so you can use them in for loops. They've got
		 * all the functions and properties of standard arrays
		 * such as `group.length` and functions like `group.includes()`.
		 *
		 * Changing a group setting changes it for all the sprites in the
		 * group ("dynamic inheritance").
		 *
		 * All groups inherit from the base group `allSprites`.
		 *
		 * Groups can have subgroups, creating a hierarchy of inheritance.
		 *
		 * @param [sprites] the sprites to add to the group
		 */
		constructor(...sprites: Sprite[]);

		/**
		 * Makes contact meshes for group sprites.
		 *
		 * The mesh is made from an image or animation assigned to the group
		 * or one of the group's sprites. If it's not loaded yet, the mesh is
		 * created later and existing colliders/sensors stay in place until then.
		 *
		 * See `sprite.makeMesh` for more info.
		 *
		 * Set to `true` to make meshes with at least 95% coverage of
		 * opaque pixels in the group or group sprite's imagery.
		 *
		 * Set to a decimal number between `0` and `1` to manual specify
		 * the minimum coverage. Set to a whole number (<=1) for the mesh
		 * to have that many shapes.
		 *
		 * @default false
		 */
		autoMesh: boolean | number;

		/**
		 * If true, tiles for this group are combined into a sprite
		 * with merged horizontal-run colliders and a baked image or animation.
		 */
		joinTiles: boolean;

		/**
		 * Horizontal position of group sprites.
		 */
		x: number;

		/**
		 * Vertical position of group sprites.
		 */
		y: number;

		/**
		 * Velocity of group sprites.
		 */
		vel: number;

		/**
		 * Velocity of group sprites.
		 */
		velocity: number;

		/**
		 * The angle of the group sprites' rotation, not the direction it's moving.
		 *
		 * If angleMode is set to "degrees", the value will be returned in
		 * a range of -180 to 180.
		 */
		rotation: number;

		/**
		 * The speed of the group sprites' rotation in angles per frame.
		 */
		rotationSpeed: number;

		/**
		 * If true, group sprites are drawn by q5play after each physics update.
		 */
		autoDraw: boolean;

		/**
		 * Controls the ability for group sprites to "sleep".
		 *
		 * "Sleeping" sprites are not included in the physics simulation, a
		 * sprite starts "sleeping" when it stops moving and doesn't collide
		 * with anything that it wasn't already colliding with.
		 */
		allowSleeping: boolean;

		/**
		 * If true, group sprites are updated by q5play before each physics update.
		 */
		autoUpdate: number;

		/**
		 * A bearing indicates the direction that needs to be followed to
		 * reach a destination.
		 *
		 * Setting a group sprites' bearing doesn't do anything by itself.
		 * You can apply a force to the group sprites at its bearing angle
		 * using the `applyForce` function.
		 */
		bearing: number;

		/**
		 * The bounciness of the group sprites' physics body.
		 */
		bounciness: number;

		/**
		 * The group sprites' current fill color.
		 *
		 * By default sprites get a random color.
		 */
		color: Q5.Color;

		/**
		 * The diameter of a circular sprite.
		 */
		d: number;

		/**
		 * The diameter of a circular sprite.
		 */
		diameter: number;

		/**
		 * If true, outlines of the group sprites' colliders and sensors will be drawn.
		 *
		 * Use the keyboard shortcut Command+B to toggle `allSprites.debug`.
		 */
		debug: boolean;

		/**
		 * The density of the group sprites' physics body.
		 */
		density: number;

		/**
		 * The angle of the group sprites' movement.
		 */
		direction: number;

		/**
		 * The amount of resistance group sprites has to being moved.
		 */
		drag: number;
		// fill is an Array method, don't redefine it
		/**
		 * The amount the group sprites' colliders resist moving
		 * when rubbing against other colliders.
		 */
		friction: number;

		/**
		 * Whether the group sprites can be grabbed by a pointer.
		 */
		grabbable: boolean;

		/**
		 * A ratio that defines how much the group sprites are affected by gravity.
		 */
		gravityScale: number;

		/**
		 * The group sprites' heading. This is a string that can be set to
		 * "up", "down", "left", "right", "upRight", "upLeft", "downRight"
		 *
		 * The setter's input parser ignores capitalization, spaces,
		 * underscores, dashes, and cardinal direction word order.
		 */
		heading: string;

		/**
		 * The height of the group sprites.
		 */
		h: number;

		/**
		 * The height of the group sprites.
		 */
		height: number;

		/**
		 * Set this to true if the group sprites goes really fast to prevent
		 * inaccurate physics simulation.
		 */
		isSuperFast: boolean;

		/**
		 * Sprites with higher layer values are drawn on top of
		 * sprites with lower layer values.
		 *
		 * Because canvas rendering overlays new elements onto previous ones,
		 * sprites drawn first end up in the background, while
		 * sprites drawn later appear in the foreground.
		 *
		 * By default, sprites are drawn in the order they were created.
		 *
		 * Sprites without imagery or a custom draw function are
		 * represented by filled debug shapes, which are drawn last
		 * for optimal performance, regardless of their layer value.
		 */
		layer: number;

		/**
		 * When the physics simulation is progressed in `world.physicsUpdate`,
		 * each sprite's life is decreased by `world.timeScale`.
		 *
		 * If life becomes less than or equal to 0, the group sprites will
		 * be removed.
		 */
		life: number;

		/**
		 * The mass of the group sprites' physics body.
		 */
		mass: number;

		/**
		 * The physics type of the group sprites, which determines how it interacts with
		 * other sprites in the physics simulation.
		 *
		 * It can be set to DYNAMIC/DYN, STATIC/STA, or KINEMATIC/KIN.
		 *
		 * If set to `null`, group sprites are created without a physics body,
		 * so they can't have colliders or sensors. If you don't need the
		 * sprites to rotate or scale, consider using Visuals for even
		 * better performance.
		 */
		physics: string | null;

		/**
		 * The physics type of the group sprites, which determines how it interacts with
		 * other sprites in the physics simulation.
		 *
		 * It can be set to DYNAMIC/DYN, STATIC/STA, or KINEMATIC/KIN.
		 */
		physicsType: string;

		/**
		 * If true, the group sprites' physics body is included in the physics simulation.
		 */
		physicsEnabled: boolean;

		/**
		 * If true, q5play will draw sprites at integer pixel precision.
		 *
		 * This is useful for making retro games.
		 *
		 * By default q5play draws sprites with subpixel rendering.
		 */
		pixelPerfect: boolean;

		/**
		 * Simulates friction that slows down group sprites rolling on another sprite,
		 * like a soccer ball rolling to a stop on high grass.
		 */
		rollingResistance: number;

		/**
		 * The amount the group sprites resists rotating.
		 */
		rotationDrag: number;

		/**
		 * If true, the group sprites can not rotate.
		 */
		rotationLock: boolean;

		/**
		 * Horizontal and vertical scale of the group sprites.
		 *
		 * Components can be negative to flip/mirror the group sprites on an axis.
		 *
		 * The `valueOf` function for `sprite.scale` returns the scale as a
		 * number. This enables users to do things like `sprite.scale *= 2`
		 * to double the group sprites' scale.
		 */
		scale: number | number[] | { x: number; y: number };

		/**
		 * Wake group sprites up or put it to sleep.
		 *
		 * "Sleeping" sprites are not included in the physics simulation, a
		 * sprite starts "sleeping" when it stops moving and doesn't collide
		 * with anything that it wasn't already colliding with.
		 */
		sleeping: boolean;

		/**
		 * The group sprites' stroke color.
		 */
		stroke: Q5.Color;

		/**
		 * The group sprites' stroke weight, the thickness of its outline.
		 */
		strokeWeight: number;

		/**
		 * The group sprites' speed.
		 *
		 * Setting speed to a negative value will make the group sprites move
		 * 180 degrees opposite of its current direction angle.
		 */
		speed: number;

		/**
		 * The group sprites' speed along the surface of its collider(s),
		 * like a conveyor belt.
		 */
		surfaceSpeed: number;

		/**
		 * Text displayed at the center of the group sprites.
		 */
		text: number;

		/**
		 * The group sprites' text fill color. Black by default.
		 */
		textFill: Q5.Color;

		/**
		 * The group sprites' text stroke color.
		 * No stroke by default, does not inherit from the sketch's stroke color.
		 */
		textStroke: Q5.Color;

		/**
		 * The group sprites' text stroke weight, the thickness of its outline.
		 * No stroke by default, does not inherit from the sketch's stroke weight.
		 */
		textStrokeWeight: number;

		/**
		 * The group sprites' text size, the sketch's current textSize by default.
		 */
		textSize: number;

		/**
		 * If true the group sprites are shown, if set to false the group sprites are hidden.
		 *
		 * Becomes null when the group sprites are off screen but will be drawn and
		 * set to true again if it goes back on screen.
		 */
		visible: boolean;

		/**
		 * The width of the group sprites.
		 */
		w: number;

		/**
		 * The width of the group sprites.
		 */
		width: number;

		/**
		 * If true, new group sprites will have a sensor instead of a collider.
		 * @default false
		 */
		withSensor: boolean;

		/**
		 * Each group has a unique id number. Don't change it!
		 * It's useful for debugging.
		 */
		idNum: number;

		/**
		 * Groups can have subgroups, which inherit the properties
		 * of their parent groups.
		 * @default []
		 */
		subgroups: {
			[x: string]: any;
		}[];

		/**
		 * The direct parent group that this group inherits properties from.
		 */
		parent: any;

		/**
		 * Creates a new sprite with the traits of the group and adds it to the group.
		 */
		Sprite: typeof Sprite;

		/**
		 * Creates a new subgroup that inherits the traits of the group.
		 */
		Group: typeof Group;

		/**
		 * A property of the `allSprites` group only,
		 * that controls whether sprites are automatically deleted
		 * when they are 10,000 pixels away from the camera.
		 *
		 * It only needs to be set to false once and then it will
		 * remain false for the rest of the sketch, unless changed.
		 */
		autoCull: boolean;

		/**
		 * Alias for `group.push`.
		 *
		 * Adds a sprite to the end of the group.
		 */
		add(...sprites: Sprite[]): number;

		/**
		 * Alias for `group.includes`.
		 *
		 * Check if a sprite is in the group.
		 */
		contains(searchElement: Sprite, fromIndex?: number): boolean;

		/**
		 * Depending on the value that the amount property is set to, the group will
		 * either add or delete sprites.
		 */
		get amount(): number;
		set amount(val: number);

		/**
		 * Returns true on the first frame that the group collides with the
		 * target group.
		 *
		 * Custom collision event handling can be done by using this function
		 * in an if statement or adding a callback as the second parameter.
		 *
		 * @param target
		 * @param callback
		 */
		collides(target: Group, callback?: Function): boolean;

		/**
		 * Returns the amount of frames that the group has been colliding
		 * with the target group for, which is a truthy value. Returns 0 if
		 * the group is not colliding with the target group.
		 *
		 * @param target
		 * @param callback
		 * @return {Number} frames
		 */
		colliding(target: Group, callback?: Function): number;

		/**
		 * Returns true on the first frame that the group no longer overlaps
		 * with the target group.
		 *
		 * @param target
		 * @param callback
		 * @return {Boolean}
		 */
		collided(target: Group, callback?: Function): boolean;

		/**
		 * Returns true on the first frame that the group overlaps with the
		 * target group.
		 *
		 * Custom overlap event handling can be done by using this function
		 * in an if statement or adding a callback as the second parameter.
		 *
		 * @param target
		 * @param callback
		 */
		overlaps(target: Group, callback?: Function): boolean;

		/**
		 * Returns the amount of frames that the group has been overlapping
		 * with the target group for, which is a truthy value. Returns 0 if
		 * the group is not overlapping with the target group.
		 *
		 * @param target
		 * @param callback
		 * @return {Number} frames
		 */
		overlapping(target: Group, callback?: Function): number;

		/**
		 * Returns true on the first frame that the group no longer overlaps
		 * with the target group.
		 *
		 * @param target
		 * @param callback
		 * @return {Boolean}
		 */
		overlapped(target: Group, callback?: Function): boolean;

		/**
		 * Sets a pass through contact relationship between the group and the target group.
		 *
		 * If you want the group sprites to never interact with the physics simulation,
		 * passing through all other sprites, consider setting `group.physics = null`
		 * for better performance.
		 * @param target
		 */
		pass(target: Group): void;

		/**
		 * Sets a pass through contact relationship between the group and the target group.
		 *
		 * If you want the group sprites to never interact with the physics simulation,
		 * passing through all other sprites, consider setting `group.physics = null`
		 * for better performance.
		 * @param target
		 */
		passes(target: Group): void;

		/**
		 * Applies a force magnitude to the group at its bearing.
		 */
		applyForce(amount: number, origin?: { x: number; y: number }): void;

		/**
		 * Applies a force vector to the group.
		 */
		applyForce(force: { x: number; y: number }, origin?: { x: number; y: number }): void;

		/**
		 * Applies a force scaled to member masses using a magnitude.
		 */
		applyForceScaled(amount: number, origin?: { x: number; y: number }): void;

		/**
		 * Applies a force scaled to member masses using a vector.
		 */
		applyForceScaled(force: { x: number; y: number }, origin?: { x: number; y: number }): void;

		/**
		 * Force-based version of orbit around `group.centroid` that applies a force to
		 * each sprite rather than setting velocities directly, so collisions, other
		 * forces, or a force that is too weak can pull sprites off orbit. Call it
		 * every frame, unlike setting `orbitSpeed`, which updates automatically.
		 * Only dynamic sprites are affected, and rotations are left alone.
		 *
		 * @param rate target angular distance per physics update, 0 brings sprites to rest relative to the centroid
		 * @param maxForce maximum force applied to each sprite, 20 by default
		 */
		applyOrbit(rate?: number, maxForce?: number): void;

		/**
		 * Applies wind to the group.
		 */
		applyWind(speed: number, angle: number, drag?: number, lift?: number): void;

		/**
		 * Applies buoyancy to each sprite's colliders.
		 * @param fluidPosition point on the fluid surface in q5play coordinates
		 * @param fluidNormal unit surface normal pointing out of the fluid; defaults to up
		 * @param fluidVelocity fluid velocity; defaults to zero
		 * @param angularDrag angular drag coefficient in 1/s; defaults to 0.5
		 * @param linearDrag linear drag coefficient in 1/s; defaults to 0.5
		 * @param density fluid density; defaults to 1
		 */
		applyBuoyancy(
			fluidPosition: number[] | { x: number; y: number },
			fluidNormal?: number[] | { x: number; y: number },
			fluidVelocity?: number[] | { x: number; y: number },
			angularDrag?: number,
			linearDrag?: number,
			density?: number
		): void;

		/**
		 * Applies a force to the group's center of mass attracting it to
		 * the given position.
		 */
		attractTo(x: number, y: number, force?: number): void;

		/**
		 * Applies a force to the group's center of mass attracting it to
		 * the given position.
		 */
		attractTo(pos: { x: number; y: number }, force?: number): void;
		applyTorque(torque: any): void;

		/**
		 * Moves each sprite in the group to a destination at a constant speed,
		 * maintaining their relative offsets from the group's centroid.
		 */
		moveTo(x: number | null, y: number | null, speed?: number): PromiseLike<boolean>;

		/**
		 * Moves each sprite in the group to a destination at a constant speed,
		 * maintaining their relative offsets from the group's centroid.
		 */
		moveTo(pos: { x: number | null; y: number | null }, speed?: number): PromiseLike<boolean>;

		/**
		 * Moves the group towards a position.
		 */
		moveTowards(x: number | null, y: number | null, tracking?: number): void;

		/**
		 * Moves the group towards a position.
		 */
		moveTowards(pos: { x: number | null; y: number | null }, tracking?: number): void;

		/**
		 * Orbit center used by `orbit` and `applyOrbit`.
		 *
		 * Can be assigned a position object. Assign `null` to get the
		 * default behavior, placing the centroid at the center of the group.
		 */
		centroid: { x: number; y: number } | [number, number] | null;

		/**
		 * Angular distance per physics update for the group's continuous orbit.
		 * Positive values orbit clockwise; 0 stops the orbit.
		 */
		orbitSpeed: number;

		/**
		 * Whether the group's sprites rotate as they orbit.
		 */
		orbitSpin: boolean;

		/**
		 * Orbits the group's sprites by a specific angle around
		 * `group.centroid` at the given speed, then stops.
		 *
		 * @param angle total angular distance to orbit by
		 * @param speed angular distance to orbit per physics update
		 * @param spin if true sprites rotate along with the orbit, default is false
		 */
		orbit(angle: number, speed?: number, spin?: boolean): PromiseLike<boolean>;

		/**
		 * Rotates each sprite in the group to a target angle. The sign of `speed`
		 * determines direction: positive = CW, negative = CCW.
		 */
		rotateTo(angle: number, speed?: number): PromiseLike<boolean>;

		/**
		 * Rotates each sprite in the group to face a position. The sign of `speed`
		 * determines direction: positive = CW, negative = CCW.
		 */
		rotateTo(pos: { x: number; y: number }, speed?: number, facing?: number): PromiseLike<boolean>;

		/**
		 * Rotates each sprite in the group by the given angle amount at the given speed.
		 */
		rotate(angle: number, speed?: number): PromiseLike<boolean>;

		/**
		 * Rotates each sprite in the group by the smallest angular distance to
		 * a target angle, stopping when they arrive.
		 */
		rotateMinTo(angle: number, speed?: number): PromiseLike<boolean>;

		/**
		 * Rotates each sprite in the group by the smallest angular distance to
		 * face a position, stopping when they arrive.
		 */
		rotateMinTo(pos: { x: number; y: number }, speed?: number, facing?: number): PromiseLike<boolean>;

		/**
		 * Rotates each sprite in the group towards an angle.
		 */
		rotateTowards(angle: number, tracking?: number): void;

		/**
		 * Rotates each sprite in the group towards a position.
		 */
		rotateTowards(pos: { x: number; y: number }, tracking?: number, facing?: number): void;

		/**
		 * Moves and rotates each sprite in the group towards a target transform,
		 * maintaining their relative offsets from the group's centroid.
		 */
		transformTowards(x: number, y: number, rotation?: number, tracking?: number): void;

		/**
		 * Moves and rotates each sprite in the group towards a target transform,
		 * maintaining their relative offsets from the group's centroid.
		 */
		transformTowards(pos: { x: number; y: number }, rotation?: number, tracking?: number): void;

		/**
		 * Applies a repelling force from a position.
		 */
		repelFrom(x: number, y: number, force?: number): void;

		/**
		 * Applies a repelling force from a position.
		 */
		repelFrom(pos: { x: number; y: number }, force?: number): void;

		/**
		 * Detects when sprites go outside the given culling boundary
		 * relative to the camera.
		 *
		 * By default, culled sprites are deleted, but a callback function
		 * can be provided to perform other operations on the culled sprites.
		 *
		 * @param top the distance that sprites can move below the canvas before they are removed
		 * @param bottom the distance that sprites can move below the canvas before they are removed
		 * @param left the distance that sprites can move beyond the left side of the canvas before they are removed
		 * @param right the distance that sprites can move beyond the right side of the canvas before they are removed
		 * @param cb the function to be run when a sprite is culled,
		 * it's given the sprite being culled, if no callback is given then the
		 * sprite is removed
		 * @return {Number} the number of sprites culled
		 */
		cull(top?: number, bottom?: number, left?: number, right?: number, cb?: Function): number;

		/**
		 * If removalCount is greater than 0, that amount of
		 * sprites starting from the start index will be removed
		 * from this group and its sub groups recursively (if any),
		 *
		 * Then any provided sprites will be added at the start index
		 * to this group and at the end of each of its parent groups recursively,
		 * if not already present in parent groups.
		 *
		 * @param start start index
		 * @param removalCount number of sprites to remove, starting from the start index
		 * @param sprites sprites to add at start index
		 * @return {Sprite[]} the removed sprites
		 */
		splice(start: number, removalCount: number, ...sprites: Sprite[]): Sprite[];

		/**
		 * Removes a sprite from this group and its sub groups (if any),
		 * but does not delete it from the world.
		 *
		 * @param item the sprite to be deleted or its index
		 * @return {Sprite} the deleted sprite or undefined if the specified sprite was not found
		 */
		remove(item: Sprite | number): Sprite;

		/**
		 * Removes all sprites from this group without deleting them.
		 * @returns the removed sprites
		 */
		removeAll(): Sprite[];

		/**
		 * Deletes the group and all its sprites
		 * from the world and every other group they belong to.
		 *
		 * Don't attempt to use a group after deleting it.
		 */
		delete(): void;

		/**
		 * Deletes all the sprites in the group.
		 *
		 * Does not delete the group itself.
		 */
		deleteAll(): void;

		/**
		 * Updates all the sprites in the group.
		 */
		update(): void;

		/**
		 * Draws all the sprites in the group.
		 */
		draw(): void;
	}

	/**
	 * The World is the Box2D physics simulation.
	 */
	class World {
		/**
		 * Gravity force vector that affects all dynamic physics colliders.
		 * @property {Number} x
		 * @property {Number} y
		 * @default { x: 0, y: 0 }
		 */
		get gravity(): any;
		set gravity(val: any);

		/**
		 * The lowest velocity an object can have before it is considered
		 * to be at rest.
		 *
		 * Adjust the bounce threshold to allow for slow moving objects
		 * but don't have it be too low, or else objects will never sleep,
		 * which will hurt performance.
		 *
		 * @default 0.19
		 */
		get bounceThreshold(): number;
		set bounceThreshold(val: number);

		/**
		 * The time elapsed in the physics simulation in seconds.
		 */
		physicsTime: number;

		/**
		 * Represents the size of a meter in pixels.
		 *
		 * Adjusting this property changes the simulated scale of the physics world.
		 * For optimal results, it should be set such that sprites are between
		 * 0.1 and 10 meters in size in the physics simulation.
		 *
		 * The default value is 60, which means that your sprites should optimally
		 * be between 6 and 600 pixels in size.
		 * @default 60
		 */
		meterSize: number;

		/**
		 * @default true
		 */
		autoStep: boolean;

		/**
		 * Performs a physics simulation step that advances all sprites
		 * forward in time by 1 / updateRate * timeScale if no timeStep is given.
		 */
		physicsUpdate(timeStep?: number): void;

		/**
		 * A time scale of 1.0 represents real time.
		 * Accepts decimal values between 0 and 2.
		 * @default 1.0
		 */
		get timeScale(): number;
		set timeScale(val: number);

		/**
		 * The fixed update rate of the physics simulation in hertz.
		 *
		 * The time step, the amount of time that passes during a
		 * physics update, is calculated to be: 1 / updateRate * timeScale
		 *
		 * Setting the update rate to a value lower than 50hz is not
		 * recommended, as simulation quality will degrade.
		 * @default 60
		 */
		get updateRate(): number;
		set updateRate(val: number);

		/**
		 * The real time in seconds since the world was created, including
		 * time spent paused.
		 */
		get realTime(): number;

		/**
		 * Returns the sprites at a position, ordered by layer.
		 *
		 * Sprites must have a physics body to be detected.
		 * @param x x coordinate or object with x and y properties
		 * @param y
		 * @param radius the distance from the point that sprites can be detected at, default is 0 (only sprites that overlap the point will be detected)
		 * @param group limit results to a specific group,
		 * allSprites by default
		 * @param cameraActiveWhenDrawn limit results to
		 * sprites drawn when the camera was active, true by default
		 * @returns an array of sprites
		 */
		getSpritesAt(x: number, y: number, radius?: number, group?: Group, cameraActiveWhenDrawn?: boolean): Sprite[];

		/**
		 * Returns the sprites at a position, ordered by layer.
		 *
		 * Sprites must have a physics body to be detected.
		 * @param pos object with x and y properties
		 * @param radius the distance from the point that sprites can be detected at, default is 0 (only sprites that overlap the point will be detected)
		 * @param group limit results to a specific group, allSprites by default
		 * @param cameraActiveWhenDrawn limit results to sprites drawn when the camera was active, true by default
		 * @returns an array of sprites
		 */
		getSpritesAt(pos: { x: number; y: number }, radius?: number, group?: Group, cameraActiveWhenDrawn?: boolean): Sprite[];

		/**
		 * Returns the sprite at the specified position
		 * on the top most layer, drawn when the camera was on.
		 *
		 * The sprite must have a physics body to be detected.
		 * @param x x coordinate or object with x and y properties
		 * @param y
		 * @param radius the distance from the point that sprites can be detected at, default is 0 (only sprites that overlap the point will be detected)
		 * @param group the group to search
		 * @returns a sprite
		 */
		getSpriteAt(x: number, y: number, radius?: number, group?: Group): Sprite;

		/**
		 * Returns the sprite at the specified position
		 * on the top most layer, drawn when the camera was on.
		 *
		 * The sprite must have a physics body to be detected.
		 * @param pos object with x and y properties
		 * @param radius the distance from the point that sprites can be detected at, default is 0 (only sprites that overlap the point will be detected)
		 * @param group the group to search
		 * @returns a sprite
		 */
		getSpriteAt(pos: { x: number; y: number }, radius?: number, group?: Group): Sprite;

		/**
		 * "Sleeping" sprites get temporarily ignored during physics
		 * simulation. A sprite starts "sleeping" when it stops moving and
		 * doesn't collide with anything that it wasn't already touching.
		 *
		 * This is an important performance optimization that you probably
		 * shouldn't disable for every sprite in the world.
		 * @default true
		 */
		get allowSleeping(): boolean;
		set allowSleeping(val: boolean);

		/**
		 * Finds the first sprite (with a physics body) that
		 * intersects a ray (line).
		 *
		 * @param startPos starting position of the ray cast, object with x and y properties or array [x, y]
		 * @param direction direction angle of the ray
		 * @param maxDistance max distance the ray should check, default 10000
		 * @returns The first sprite the ray hits or undefined
		 */
		rayCast(startPos: { x: number; y: number } | number[], direction: number, maxDistance?: number): Sprite;

		/**
		 * Finds the first sprite (with a physics body) that
		 * intersects a ray from startPos to endPos.
		 *
		 * @param startPos starting position of the ray cast
		 * @param endPos end position of the ray cast
		 * @returns The first sprite the ray hits or undefined
		 */
		rayCast(startPos: { x: number; y: number } | number[], endPos: { x: number; y: number } | number[]): Sprite;

		/**
		 * Finds all sprites (with physics bodies) that intersect
		 * a ray (line), sorted by distance.
		 *
		 * @param startPos starting position of the ray cast, object with x and y properties or array [x, y]
		 * @param direction direction angle of the ray
		 * @param maxDistance max distance the ray should check, default 10000
		 * @param limiter callback run each time the ray hits a sprite; return true to stop the ray
		 * @returns An array of sprites that the ray cast hit, sorted by distance. The sprite closest to the starting point will be at index 0. If a limiter is provided, this array includes the sprite that caused the ray to stop.
		 */
		rayCastAll(startPos: { x: number; y: number } | number[], direction: number, maxDistance?: number, limiter?: Function): Sprite[];

		/**
		 * Finds all sprites (with physics bodies) that intersect
		 * a ray from startPos to endPos, sorted by distance.
		 *
		 * @param startPos starting position of the ray cast
		 * @param endPos end position of the ray cast
		 * @param limiter callback run each time the ray hits a sprite; return true to stop the ray
		 * @returns An array of sprites that the ray cast hit, sorted by distance.
		 */
		rayCastAll(startPos: { x: number; y: number } | number[], endPos: { x: number; y: number } | number[], limiter?: Function): Sprite[];

		/**
		 * Finds the first sprite (with a physics body) that
		 * intersects a swept circle (capsule cast) from startPos to endPos.
		 *
		 * @param startPos starting position of the cast, object with x and y properties or array [x, y]
		 * @param endPos end position of the cast
		 * @param radius radius of the circle
		 * @returns The first sprite hit or undefined
		 */
		circleCast(startPos: { x: number; y: number } | number[], endPos: { x: number; y: number } | number[], radius: number): Sprite;

		/**
		 * Finds the first sprite hit by sweeping a circle in a direction.
		 *
		 * @param startPos starting position of the cast
		 * @param direction direction angle of the cast
		 * @param radius radius of the circle
		 * @param maxDistance max distance to check, default 10000
		 * @returns The first sprite hit or undefined
		 */
		circleCast(startPos: { x: number; y: number } | number[], direction: number, radius: number, maxDistance?: number): Sprite;

		/**
		 * Finds all sprites (with physics bodies) that intersect
		 * a swept circle (capsule cast) from startPos to endPos, sorted by distance.
		 *
		 * @param startPos starting position of the cast
		 * @param endPos end position of the cast
		 * @param radius radius of the circle
		 * @param limiter callback run each time the cast hits a sprite; return true to stop the cast
		 * @returns An array of sprites hit, sorted by distance.
		 */
		circleCastAll(startPos: { x: number; y: number } | number[], endPos: { x: number; y: number } | number[], radius: number, limiter?: Function): Sprite[];

		/**
		 * Finds all sprites hit by sweeping a circle in a direction, sorted by distance.
		 *
		 * @param startPos starting position of the cast
		 * @param direction direction angle of the cast
		 * @param radius radius of the circle
		 * @param maxDistance max distance to check, default 10000
		 * @param limiter callback run each time the cast hits a sprite; return true to stop the cast
		 * @returns An array of sprites hit, sorted by distance.
		 */
		circleCastAll(startPos: { x: number; y: number } | number[], direction: number, radius: number, maxDistance?: number, limiter?: Function): Sprite[];

		/**
		 * Applies an explosive force to sprites within the radius of the explosion.
		 *
		 * @param x x coordinate or object with x and y properties of the center of the explosion
		 * @param y
		 * @param radius the distance from the center of the explosion that sprites can be affected by the explosion
		 * @param magnitude the strength of the explosion force, default is 1
		 * @param falloff how much the explosion force decreases as sprites are farther from the center of the explosion, default is 0.1 (10% decrease per pixel)
		 */
		explodeAt(x: number, y: number, radius?: number, magnitude?: number, falloff?: number): void;
		explodeAt(pos: { x: number; y: number }, radius?: number, magnitude?: number, falloff?: number): void;

		/**
		 * The number of physics bodies currently awake in the world.
		 * @readonly
		 */
		get awakeBodies(): number;

		/**
		 * The minimum impact velocity needed for a hit event to be fired.
		 */
		get hitThreshold(): number;
		set hitThreshold(val: number);

		/**
		 * Returns a plain-object snapshot of Box2D world performance profile data.
		 * Changing the returned object does not affect the physics world.
		 * @readonly
		 */
		get profile(): {
			step: number;
			pairs: number;
			collide: number;
			solve: number;
			solverSetup: number;
			constraints: number;
			prepareConstraints: number;
			integrateVelocities: number;
			warmStart: number;
			solveImpulses: number;
			integratePositions: number;
			relaxImpulses: number;
			restitution: number;
			storeImpulses: number;
			splitIslands: number;
			transforms: number;
			sensorHits: number;
			jointEvents: number;
			hitEvents: number;
			refit: number;
			bullets: number;
			sleepIslands: number;
			sensors: number;
		};

		/**
		 * Box2D world counter/statistics data.
		 * @readonly
		 */
		get debugInfo(): any;

		/**
		 * The number of sub-steps per physics update.
		 * More sub-steps increases accuracy at the cost of performance.
		 * @default 4
		 */
		subSteps: number;

		/**
		 * Alias for `physicsUpdate`.
		 */
		step(timeStep?: number): void;

		/**
		 * The Box2D world ID. Don't change it!
		 */
		wID: b2WorldId;
	}

	/**
	 * The Camera controls the position and zoom of the view of the world that is drawn on the canvas.
	 */
	class Camera {
		/**
		 * Read only. True if the camera is active.
		 * Use camera.on() to activate the camera.
		 * @default false
		 */
		isActive: boolean;

		/**
		 * The camera's x position.
		 */
		get x(): number;
		set x(val: number);

		/**
		 * The camera's y position.
		 */
		get y(): number;
		set y(val: number);

		/**
		 * Gets the camera's position as a readonly {x, y} object that
		 * won't be updated if the camera moves. Useful for saving the
		 * camera's position at a specific moment in time.
		 */
		get pos(): { x: number; y: number };

		/**
		 * The camera's position.
		 */
		set pos(val: number[] | { x: number; y: number });

		/**
		 * The camera's position vector.
		 */
		get position(): Q5.Vector;
		set position(val: number[] | { x: number; y: number });

		/**
		 * Moves the camera to a position.
		 *
		 * @param x
		 * @param y
		 * @param speed
		 * @returns resolves true when the camera reaches the target position
		 */
		moveTo(x: number, y: number, speed: number): Promise<boolean>;

		/**
		 * Camera zoom.
		 *
		 * A scale of 1 will be the normal size. Setting it to 2
		 * will make everything appear twice as big. .5 will make
		 * everything look half size.
		 * @default 1
		 */
		get zoom(): number;
		set zoom(val: number);

		/**
		 * Zoom the camera at a given speed.
		 *
		 * @param target The target zoom
		 * @param speed The amount of zoom per frame
		 * @returns resolves true when the camera reaches the target zoom
		 */
		zoomTo(target: number, speed: number): Promise<boolean>;

		/**
		 * Activates the camera.
		 *
		 * The canvas will be drawn according to the camera position and scale until
		 * camera.off() is called.
		 */
		on(): void;

		/**
		 * Deactivates the camera.
		 *
		 * The canvas will be drawn normally, ignoring the camera's position
		 * and scale until camera.on() is called.
		 */
		off(): void;
	}

	/**
	 * A Joint is used to constrain the movement of two sprites relative
	 * to each other, which can lead to nuanced physics interactions.
	 */
	class Joint {
		/**
		 * Don't use the Joint constructor directly, use one of these
		 * joint constructors instead:
		 *
		 * GlueJoint, DistanceJoint, WheelJoint, HingeJoint,
		 * SliderJoint, or GrabberJoint.
		 *
		 * @param spriteA
		 * @param spriteB
		 * @param type
		 */
		constructor(spriteA: Sprite, spriteB: Sprite, type?: string);

		/**
		 * The first sprite in the joint.
		 */
		spriteA: Sprite;

		/**
		 * The second sprite in the joint.
		 */
		spriteB: Sprite;

		/**
		 * The type of joint. Can be one of:
		 *
		 * "glue", "distance", "wheel", "hinge", "slider", or "grabber".
		 *
		 * Can't be changed after the joint is created.
		 */
		type: string;

		/**
		 * Determines whether to draw the joint if spriteA
		 * or spriteB is drawn.
		 * @default true
		 */
		visible: boolean;

		/**
		 * Offset to the joint's anchorA position from the center of spriteA.
		 *
		 * Only distance and hinge joints have an offsetA.
		 * @default {x: 0, y: 0}
		 */
		get offsetA(): Q5.Vector;
		set offsetA(val: number[] | { x: number; y: number } | Q5.Vector);

		/**
		 * Offset to the joint's anchorB position from the center of spriteB.
		 *
		 * Only distance, hinge, and wheel joints have an offsetB.
		 * @default {x: 0, y: 0}
		 */
		get offsetB(): Q5.Vector;
		set offsetB(val: number[] | { x: number; y: number } | Q5.Vector);

		/**
		 * Function that draws the joint. Can be overridden by the user.
		 */
		get draw(): Function;
		set draw(val: Function);

		/**
		 * Set to true if you want the joint's sprites to collide with
		 * each other.
		 * @default false
		 */
		get collideConnected(): boolean;
		set collideConnected(val: boolean);

		/**
		 * How much force the joint is applying to keep the two sprites together.
		 * @readonly
		 */
		get reactionForce(): any;

		/**
		 * How much torque the joint is applying to keep the two sprites together.
		 * @readonly
		 */
		get reactionTorque(): any;

		/**
		 * The amount of force that must be applied to the joint before it breaks.
		 *
		 * Setting the threshold too high leads to instability. Use
		 * `sprite.addCollider` to simulate unbreakable bonds between shapes.
		 * @default 500
		 */
		get forceThreshold(): number;
		set forceThreshold(val: number);

		/**
		 * The amount of torque that must be applied to the joint before it breaks.
		 *
		 * Setting the threshold too high leads to instability. Use
		 * `sprite.addCollider` to simulate unbreakable bonds between shapes.
		 * @default 500
		 */
		get torqueThreshold(): number;
		set torqueThreshold(val: number);

		/**
		 * This function is run when the joint's reaction force exceeds the
		 * force threshold or its reaction torque exceeds the torque threshold.
		 *
		 * By default, the sprites' speed and rotation speed are set to 0
		 * and the joint is deleted, simulating a break.
		 */
		onStrain(): void;

		/**
		 * Deletes the joint from the world and from each of the
		 * associated sprites' joints arrays.
		 */
		delete(): void;

		/**
		 * The Box2D joint ID. Don't change it!
		 */
		jID: b2JointId;
	}

	class GlueJoint extends Joint {
		/**
		 * Glue joints are used to glue two sprites together.
		 *
		 * @param spriteA
		 * @param spriteB
		 */
		constructor(spriteA: Sprite, spriteB: Sprite);
		get springiness(): number;
		set springiness(val: number);
		get damping(): number;
		set damping(val: number);
	}

	class DistanceJoint extends Joint {
		/**
		 * Distance joints are used to constrain the distance
		 * between two sprites.
		 *
		 * @param spriteA
		 * @param spriteB
		 */
		constructor(spriteA: Sprite, spriteB: Sprite);

		/**
		 * The current distance between the two joint anchors.
		 * @readonly
		 */
		get currentLength(): number;

		/**
		 * The target length of the joint between the two joint anchors.
		 *
		 * It's set to the current distance between the two sprites
		 * when the joint is created.
		 */
		get length(): number;
		set length(val: number);

		/**
		 * Whether the joint's length limits are enabled.
		 * When enabled a min/max length range constrains the joint.
		 * @default false
		 */
		get limitsEnabled(): boolean;
		set limitsEnabled(val: boolean);

		/**
		 * The minimum length allowed when limits are enabled.
		 * @readonly
		 */
		get minLength(): number;

		/**
		 * The maximum length allowed when limits are enabled.
		 * @readonly
		 */
		get maxLength(): number;

		/**
		 * Accepts a number to set a symmetric range
		 * or an array with the minimum and maximum length limits.
		 */
		set range(val: [number, number] | number);

		/**
		 * Whether spring behavior is enabled for the joint.
		 * @default true
		 */
		get springEnabled(): boolean;
		set springEnabled(val: boolean);

		/**
		 * The springiness of the joint, a 0-1 ratio.
		 *
		 * 0 is rigid, 0.5 is bouncy, 1 is loose.
		 * @default 0
		 */
		get springiness(): number;
		set springiness(val: number);

		/**
		 * Damping is a 0-1 ratio describing how quickly the joint loses
		 * vibrational energy.
		 *
		 * 0.0 means no damping, 1.0 means critical damping, which will stop
		 * the joint from vibrating at all.
		 *
		 * Damping only effects joints that have a
		 * springiness greater than 0.
		 * @default 0.0
		 */
		get damping(): number;
		set damping(val: number);

		/**
		 * Whether the joint's motor is enabled.
		 * @default false
		 */
		get motorEnabled(): boolean;
		set motorEnabled(val: boolean);

		/**
		 * Motor speed.
		 * @default 0
		 */
		get speed(): number;
		set speed(val: number);

		/**
		 * Maximum motor force the motor can apply.
		 */
		get maxPower(): number;
		set maxPower(val: number);

		/**
		 * The current motor force being applied by the joint.
		 * @readonly
		 */
		get power(): number;
	}

	class WheelJoint extends Joint {
		/**
		 * Wheel joints can be used to create vehicles!
		 *
		 * By default `motorEnabled` is false, `angle` is 90 degrees,
		 * `maxPower` is 1000, `springiness` is 0.1, and `damping` is 0.7.
		 *
		 * @param spriteA the vehicle body
		 * @param spriteB the wheel
		 */
		constructor(spriteA: Sprite, spriteB: Sprite);

		/**
		 * The angle at which the wheel is attached to the vehicle body.
		 *
		 * The default is 90 degrees (PI/2 in radians).
		 * @default 90
		 */
		get angle(): number;
		set angle(val: number);

		/**
		 * Whether the joint's suspension limits are enabled.
		 * When enabled a min/max distance from resting constrains the joint.
		 * @default false
		 */
		get limitsEnabled(): boolean;
		set limitsEnabled(val: boolean);

		/**
		 * The minimum distance the wheel's suspension can contract
		 * from 0, which represents the resting position,
		 * when limits are enabled.
		 * @readonly
		 */
		get lowerLimit(): number;

		/**
		 * The maximum distance the wheel's suspension can extend
		 * from 0, which represents the resting position,
		 * when limits are enabled.
		 * @readonly
		 */
		get upperLimit(): number;

		/**
		 * The distance the wheel's suspension can contract or extend
		 * from 0, which represents the resting position.
		 *
		 * Accepts a number to set a symmetric range
		 * or an array with the minimum and maximum length limits.
		 */
		set range(val: [number, number] | number);

		/**
		 * Whether the wheel joint has suspension,
		 * which can make it ride smoother over bumps.
		 * @default true
		 */
		get springEnabled(): boolean;
		set springEnabled(val: boolean);

		/**
		 * The springiness of the joint, a 0-1 ratio.
		 *
		 * 0.0 is rigid, 0.5 is bouncy, 1.0 is loose.
		 * @default 0.0
		 */
		get springiness(): number;
		set springiness(val: number);

		/**
		 * Damping is a 0-1 ratio describing how quickly the joint loses
		 * vibrational energy.
		 *
		 * 0.0 means no damping, 1.0 means critical damping, which will stop
		 * the joint from vibrating at all.
		 *
		 * Damping only effects joints that have a
		 * springiness greater than 0.
		 * @default 0.0
		 */
		get damping(): number;
		set damping(val: number);

		/**
		 * Whether the joint's motor is enabled.
		 * @default false
		 */
		get motorEnabled(): boolean;
		set motorEnabled(val: boolean);

		/**
		 * Motor speed.
		 * @default 0
		 */
		get speed(): number;
		set speed(val: number);

		/**
		 * Maximum torque the motor can apply.
		 */
		get maxPower(): number;
		set maxPower(val: number);

		/**
		 * The current torque being applied by the motor.
		 * @readonly
		 */
		get power(): number;
	}

	class HingeJoint extends Joint {
		/**
		 * Hinge joints attach two sprites together at a pivot point,
		 * constraining them to rotate around this point, like a hinge.
		 *
		 * Also known as a revolute joint.
		 *
		 * @param spriteA
		 * @param spriteB
		 */
		constructor(spriteA: Sprite, spriteB: Sprite);

		/**
		 * Whether the joint's angle limits are enabled.
		 * When enabled a min/max angle range constrains the joint.
		 * @default false
		 */
		get limitsEnabled(): boolean;
		set limitsEnabled(val: boolean);

		/**
		 * The lower limit of rotation.
		 * @readonly
		 */
		get minAngle(): number;

		/**
		 * The upper limit of rotation.
		 * @readonly
		 */
		get maxAngle(): number;

		/**
		 * Accepts a number to set a symmetric range
		 * or an array with the lower and upper limits of rotation.
		 */
		set range(val: [number, number] | number);

		/**
		 * The joint's current angle of rotation.
		 * @readonly
		 */
		get angle(): number;

		/**
		 * Whether spring behavior is enabled.
		 * @default false
		 */
		get springEnabled(): boolean;
		set springEnabled(val: boolean);

		/**
		 * The springiness of the joint, a 0-1 ratio.
		 *
		 * 0 is rigid, 0.5 is bouncy, 1 is loose.
		 * @default 0
		 */
		get springiness(): number;
		set springiness(val: number);

		/**
		 * Damping ratio, 0-1. Higher values reduce oscillation faster.
		 * @default 0
		 */
		get damping(): number;
		set damping(val: number);

		/**
		 * Whether the joint's motor is enabled.
		 * @default false
		 */
		get motorEnabled(): boolean;
		set motorEnabled(val: boolean);

		/**
		 * Motor speed.
		 * @default 0
		 */
		get speed(): number;
		set speed(val: number);

		/**
		 * Maximum torque the motor can apply.
		 */
		get maxPower(): number;
		set maxPower(val: number);

		/**
		 * The current torque being applied by the motor.
		 * @readonly
		 */
		get power(): number;
	}

	class SliderJoint extends Joint {
		/**
		 * A slider joint constrains the motion of two sprites to sliding
		 * along a common axis, without rotation.
		 *
		 * Also known as a prismatic joint.
		 *
		 * @param spriteA
		 * @param spriteB
		 */
		constructor(spriteA: Sprite, spriteB: Sprite);

		/**
		 * The current displacement of spriteB along the slide axis.
		 * @readonly
		 */
		get translation(): number;

		/**
		 * Whether the joint's translation limits are enabled.
		 * @default false
		 */
		get limitsEnabled(): boolean;
		set limitsEnabled(val: boolean);

		/**
		 * The mathematical lower limit of translation.
		 * @readonly
		 */
		get lowerLimit(): number;

		/**
		 * The mathematical upper limit of translation.
		 * @readonly
		 */
		get upperLimit(): number;

		/**
		 * Accepts a number to set a symmetric range
		 * or an array with the lower and upper translation limits.
		 */
		set range(val: [number, number] | number);

		/**
		 * Whether spring behavior is enabled.
		 * @default false
		 */
		get springEnabled(): boolean;
		set springEnabled(val: boolean);

		/**
		 * The springiness of the joint, a 0-1 ratio.
		 *
		 * 0 is rigid, 0.5 is bouncy, 1 is loose.
		 * @default 0
		 */
		get springiness(): number;
		set springiness(val: number);

		/**
		 * Damping ratio, 0-1. Higher values reduce oscillation faster.
		 * @default 0
		 */
		get damping(): number;
		set damping(val: number);

		/**
		 * Whether the joint's motor is enabled.
		 * @default true
		 */
		get motorEnabled(): boolean;
		set motorEnabled(val: boolean);

		/**
		 * Motor speed.
		 * @default 0
		 */
		get speed(): number;
		set speed(val: number);

		/**
		 * Maximum force the motor can apply.
		 * @default 10
		 */
		get maxPower(): number;
		set maxPower(val: number);

		/**
		 * The current motor force being applied.
		 * @readonly
		 */
		get power(): number;

		/**
		 * The current sliding speed of the joint.
		 * @readonly
		 */
		get energy(): number;
	}

	class GrabberJoint extends Joint {
		/**
		 * A Grabber joint enables you to grab sprites and move them with
		 * a max force towards a target position.
		 *
		 * @param pointer the point at which the sprite is grabbed
		 * @param sprite the sprite to grab
		 */
		constructor(pointer: any, sprite: Sprite);

		/**
		 * The sprite being grabbed by the joint.
		 */
		sprite: Sprite;

		/**
		 * The target position of the joint that the sprite will be
		 * moved towards. Can be a coordinate array or object with x and y properties.
		 */
		get target(): any;
		set target(pos: any);

		/**
		 * The maximum spring force that the joint can exert on the sprite.
		 *
		 * By default it's 500 * the sprite's mass.
		 */
		get maxForce(): number;
		set maxForce(val: number);

		/**
		 * The maximum torque that the joint can exert on the sprite.
		 *
		 * By default it's 0.25 * the sprite's mass * the square root
		 * of the rotational inertia divided by the sprite's mass.
		 */
		get maxTorque(): number;
		set maxTorque(val: number);
	}

	class CastInfo {
		/**
		 * The sprite that was hit by the ray or circle cast.
		 */
		sprite: Sprite;

		/**
		 * The distance from the start of the cast to the intersection point.
		 */
		distance: number;

		/**
		 * The intersection point of the cast with the sprite's shape.
		 * @readonly
		 */
		get intersect(): { x: number; y: number };

		/**
		 * The angle of incidence of the cast at the intersection point.
		 * @readonly
		 */
		get incidence(): number;
	}

	class Scale {
		valueOf(): number;
	}

	/**
	 * A FriendlyError is a custom error class that extends the native JS
	 * Error class. It's used internally by q5play to make error messages
	 * more helpful.
	 *
	 * @private
	 * @param func the name of the function the error was thrown in
	 * @param errorNum the error's code number
	 * @param e an array of values relevant to the error
	 */
	class FriendlyError extends Error {
		constructor(func: any, errorNum: any, e: any);
	}

	class InputDevice {
		/**
		 * The amount of frames an input must be pressed to be considered held.
		 * @default 12
		 */
		holdThreshold: number;

		/**
		 * @param inp
		 * @returns true on the first frame that the user presses the input
		 */
		presses(inp?: string): boolean;

		/**
		 * @param inp
		 * @returns the amount of frames the user has been pressing the input
		 */
		pressing(inp?: string): number;

		/**
		 * Same as the `released` function, which is preferred.
		 * @deprecated
		 * @param inp
		 * @returns true on the first frame that the user released the input
		 */
		pressed(inp?: string): boolean;

		/**
		 * @param inp
		 * @returns true on the first frame that the user holds the input
		 */
		holds(inp?: string): boolean;

		/**
		 * @param inp
		 * @returns the amount of frames the user has been holding the input
		 */
		holding(inp?: string): number;

		/**
		 * @param inp
		 * @returns true on the first frame that the user released a held input
		 */
		held(inp?: string): boolean;

		/**
		 * @param inp
		 * @returns true on the first frame that the user released the input
		 */
		released(inp?: string): boolean;
		releases(inp?: any): boolean;
	}

	class Mouse extends InputDevice {
		/**
		 * The mouse's x position in the world.
		 */
		x: number;

		/**
		 * The mouse's y position in the world.
		 */
		y: number;

		/**
		 * The mouse's left button.
		 */
		left: number;

		/**
		 * The mouse's center button.
		 */
		center: number;

		/**
		 * The mouse's right button.
		 */
		right: number;

		/**
		 * Contains the scroll status of the mouse wheel.
		 * @property {Number} x the horizontal scroll amount
		 * @property {Number} y the vertical scroll amount
		 */
		scrollDelta: { x: number; y: number };

		/**
		 * Contains the drag status of each of the mouse's buttons.
		 */
		drag: {};

		/**
		 * True if the mouse is currently on the canvas.
		 * @default false
		 */
		isOnCanvas: boolean;

		/**
		 * True if the mouse has ever interacted with the canvas.
		 * @default false
		 */
		isActive: boolean;

		/**
		 * Gets the mouse's current position in the world as a readonly object {x, y}
		 * that won't updated if the mouse moves.
		 */
		get pos(): { x: number; y: number };

		/**
		 * The mouse's current position.
		 */
		get position(): { x: number; y: number };

		/**
		 * The mouse's CSS cursor style.
		 * @default 'default'
		 */
		get cursor(): string;
		set cursor(val: string);

		/**
		 * Controls whether the mouse is visible or not.
		 * @default true
		 */
		get visible(): boolean;
		set visible(val: boolean);

		/**
		 * @param inp
		 * @returns true on the first frame that the user moves the mouse while pressing the input
		 */
		drags(inp?: string): boolean;

		/**
		 * @param inp
		 * @returns the amount of frames the user has been moving the mouse while pressing the input
		 */
		dragging(inp?: string): number;

		/**
		 * @param inp
		 * @returns true on the first frame that the user releases the input after dragging the mouse
		 */
		dragged(inp?: string): boolean;

		/**
		 * @returns true on the first frame that the user scrolls the mouse wheel
		 */
		scrolls(): boolean;

		/**
		 * @returns the amount of frames the user has been scrolling the mouse wheel
		 */
		scrolling(): number;

		/**
		 * @returns true on the first frame that the user stops scrolling the mouse wheel
		 */
		scrolled(): boolean;
	}

	class Pointer extends InputDevice {
		constructor(pointer: any);

		/**
		 * The pointer's x position in the physics world.
		 */
		x: number;

		/**
		 * The pointer's y position in the physics world.
		 */
		y: number;

		/**
		 * The pointer's unique identifier.
		 */
		id: number;

		/**
		 * The amount of frames the pointer has been active for.
		 */
		duration: number;

		/**
		 * The pointer's absolute position on the canvas.
		 */
		canvasPos: { x: number; y: number };

		/**
		 * The pointer's pressure level, from 0 to 1.
		 *
		 * On devices that do not support pressure sensitivity,
		 * the value is 0.5 when the pointer is pressing.
		 */
		pressure: number;

		/**
		 * The amount of frames the user has been clicking, touching,
		 * or drawing on the screen with the pointer.
		 */
		press: number;

		/**
		 * @returns true on the first frame that the pointer grabs a sprite
		 */
		grabs(): boolean;

		/**
		 * @returns the amount of frames the pointer has been grabbing a sprite
		 */
		grabbing(): number;

		/**
		 * @returns true on the first frame that the pointer releases a grabbed sprite
		 */
		grabbed(): boolean;

		/**
		 * @param sprite
		 * @returns true on the first frame that the pointer overlaps the sprite
		 */
		overlaps(sprite: Sprite): boolean;

		/**
		 * @param sprite
		 * @returns the amount of frames the pointer has been overlapping the sprite
		 */
		overlapping(sprite: Sprite): number;

		/**
		 * @param sprite
		 * @returns true on the first frame that the pointer stops overlapping the sprite
		 */
		overlapped(sprite: Sprite): boolean;
	}

	class KeyBoard extends InputDevice {
		alt: number;
		arrowUp: number;
		arrowDown: number;
		arrowLeft: number;
		arrowRight: number;
		backspace: number;
		capsLock: number;
		control: number;
		enter: number;
		meta: number;
		shift: number;
		tab: number;
		get visible(): boolean;
		set visible(v: boolean);
		get cmd(): number;
		get command(): number;
		get ctrl(): number;
		get space(): any;
		get opt(): number;
		get option(): number;
		get win(): number;
		get windows(): number;
	}

	class Contro extends InputDevice {
		/**
		 * Stores the input status of buttons, triggers, and sticks on
		 * game controllers. Used internally to create controller objects
		 * for the `contros` array (aka `controllers`).
		 *
		 * Can also be used to create a mock controller object.
		 * @param gamepad gamepad object or id string for a mock controller
		 */
		constructor(gp: Gamepad | string);
		connected: boolean;
		a: number;
		b: number;
		x: number;
		y: number;

		/**
		 * Left shoulder button.
		 */
		l: number;

		/**
		 * Right shoulder button.
		 */
		r: number;

		/**
		 * Digital left trigger.
		 */
		lt: number;

		/**
		 * Digital right trigger.
		 */
		rt: number;
		select: number;
		start: number;

		/**
		 * Left stick button.
		 * Activated by pressing down on the left analog stick.
		 */
		lsb: number;

		/**
		 * Right stick button.
		 * Activated by pressing down on the right analog stick.
		 */
		rsb: number;
		up: number;
		down: number;
		left: number;
		right: number;

		/**
		 * Has x and y properties with -1 to 1 values which
		 * represent the position of the left analog stick.
		 *
		 * {x: 0, y: 0} is the center position.
		 */
		leftStick: any;

		/**
		 * Has x and y properties with -1 to 1 values which
		 * represent the position of the right analog stick.
		 *
		 * {x: 0, y: 0} is the center position.
		 */
		rightStick: any;

		/**
		 * Analog value 0-1 of the left trigger.
		 * @default 0
		 */
		leftTrigger: number;

		/**
		 * Analog value 0-1 of the right trigger.
		 * @default 0
		 */
		rightTrigger: number;

		/**
		 * Button names are mapped to `gamepad.buttons` indices.
		 */
		buttonMapping: any;

		/**
		 * Sticks and triggers are mapped to `gamepad.axes` indices.
		 */
		axeMapping: any;

		/**
		 * If the controller is a mock controller.
		 */
		isMock: boolean;
		gamepad: Gamepad;
		id: any;

		/**
		 * True if the controller has analog triggers.
		 * False if the controller has digital (button) triggers.
		 */
		hasAnalogTriggers: boolean;
		get cross(): number;
		get circle(): number;
		get square(): number;
		get triangle(): number;

		/**
		 * Alias for `leftStick`.
		 */
		get ls(): any;

		/**
		 * Alias for `rightStick`.
		 */
		get rs(): any;

		/**
		 * Alias for `l` (left shoulder button).
		 * `lb` is what it's called on Xbox controllers.
		 */
		get lb(): number;

		/**
		 * Alias for `r` (right shoulder button).
		 * `rb` is what it's called on Xbox controllers.
		 */
		get rb(): number;

		/**
		 * Alias for `l` (left shoulder button).
		 * `l1` is what it's called on PlayStation controllers.
		 */
		get l1(): number;

		/**
		 * Alias for `r` (right shoulder button).
		 * `r1` is what it's called on PlayStation controllers.
		 */
		get r1(): number;

		/**
		 * Alias for `lt` (digital left trigger).
		 * `zl` is what it's called on Nintendo controllers.
		 */
		get zl(): number;

		/**
		 * Alias for `rt` (digital right trigger).
		 * `zr` is what it's called on Nintendo controllers.
		 */
		get zr(): number;

		/**
		 * Alias for `leftTrigger` (analog left trigger).
		 * `l2` is what it's called on PlayStation controllers.
		 */
		get l2(): number;

		/**
		 * Alias for `rightTrigger` (analog right trigger).
		 * `r2` is what it's called on PlayStation controllers.
		 */
		get r2(): number;

		/**
		 * Verbose alias for `lsb`.
		 */
		get leftStickButton(): number;

		/**
		 * Verbose alias for `rsb`.
		 */
		get rightStickButton(): number;

		/**
		 * Alias for `lsb` (left stick button).
		 * `l3` is what it's called on PlayStation controllers.
		 */
		get l3(): number;

		/**
		 * Alias for `rsb` (right stick button).
		 * `r3` is what it's called on PlayStation controllers.
		 */
		get r3(): number;
	}

	class Contros extends Array<Contro> {
		/**
		 * Used internally to create the `contros` array (aka `controllers`)
		 * of `Contro` objects, which store the input status of buttons,
		 * triggers, and sticks on game controllers.
		 */
		constructor();

		/**
		 * Swap controller positions in this controllers array.
		 * @param indexA
		 * @param indexB
		 */
		swap(indexA: number, indexB: number): void;

		/**
		 * Removes a controller from this controllers array
		 * by setting `contros[index] = null`.
		 *
		 * Newly connected controllers fill the first empty slot.
		 * @param index
		 */
		remove(index: number): void;

		/**
		 * Runs when a controller is connected. By default it
		 * always returns true. Overwrite this function to customize
		 * the behavior.
		 *
		 * For example, it could be customized to filter
		 * controllers based on their model info.
		 *
		 * Doesn't run if a controller in the `controllers` array
		 * is reconnected.
		 * @param gamepad
		 * @returns true if the controller should be added to this q5play controllers array
		 */
		onConnect(gamepad: Gamepad): boolean;

		/**
		 * Runs when a controller is disconnected. by default it
		 * always returns false. Overwrite this function to customize
		 * the behavior.
		 *
		 * Removing a controller from the `controllers` array
		 * usually is not desirable, because the controller could be
		 * reconnected later. By default, the controller is kept in
		 * the array and its state is reset.
		 * @param gamepad
		 * @returns true if the controllers should be removed from this q5play controllers array
		 */
		onDisconnect(gamepad: Gamepad): boolean;
	}

	function colorPal(c: string, palette: { [key: string]: string } | string[]): string;
	function EmojiImage(emoji: string, textSize: number): Q5.Image;
	function spriteArt(txt: string, scale: number, palette: { [key: string]: string } | string[]): Q5.Image;

	/**
	 * Draws an animation.
	 * @param ani the animation
	 * @param x x coordinate to draw the animation at
	 * @param y y coordinate to draw the animation at
	 * @param dW display width
	 * @param dH display height
	 */
	function animation(ani: Ani, x: number, y: number, dW: number, dH: number): void;

	/**
	 * @param milliseconds if not specified, delays until the next frame draw
	 * @returns resolves after the delay
	 */
	function delay(milliseconds?: number): Promise<void>;

	let allSprites: Group;
	let world: World;
	let camera: Camera;
	let mouse: Mouse;
	let pointers: Pointer[];
	let pointer: Pointer;
	let kb: KeyBoard;
	let keyboard: KeyBoard;
	let contros: Contros;
	let controllers: Contros;
	let contro: Contro;
}

export {};
