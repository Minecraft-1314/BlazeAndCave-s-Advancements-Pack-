execute if score reward bac_settings matches 1 run give @s minecraft:stone_bricks 32
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +32 ","extra":[{"text":"block.minecraft.stone_bricks"}]}
scoreboard players add @s bac_advancements 1
