# Test file for Godot Tab Indicators.
# All indentation is real TAB characters, so every level should show a marker.
# Line 12 also has tabs in the middle of the line (only marked when leadingOnly is off).


class Player:
	SPEED = 300.0
	JUMP_VELOCITY = -400.0

	def __init__(self, name):
		self.name = name	# a tab before this comment
		self.x	=	0.0
		self.y = 0.0
		self.velocity_y = 0.0
		self.on_floor = True

	def physics_process(self, delta, jump_pressed, direction):
		# Add the gravity.
		if not self.on_floor:
			self.velocity_y += 980.0 * delta

		# Handle jump.
		if jump_pressed and self.on_floor:
			self.velocity_y = self.JUMP_VELOCITY
			self.on_floor = False

		# Move left / right.
		if direction:
			self.x += direction * self.SPEED * delta
		else:
			for _ in range(3):
				if abs(self.x) < 1:
					break
				self.x *= 0.5

		self.y += self.velocity_y * delta
		if self.y >= 0:
			self.y = 0.0
			self.velocity_y = 0.0
			self.on_floor = True


if __name__ == "__main__":
	p = Player("player")
	for frame in range(10):
		p.physics_process(1 / 60, jump_pressed=(frame == 0), direction=1)
		print(f"frame {frame}:\tx={p.x:7.2f}\ty={p.y:7.2f}")
