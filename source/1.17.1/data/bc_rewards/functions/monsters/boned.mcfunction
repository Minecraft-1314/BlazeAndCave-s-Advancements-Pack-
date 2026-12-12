execute if score reward bac_settings matches 1 run give @s minecraft:bone_meal 8
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +8 ","extra":[{"text":"item.minecraft.bone_meal"}]}
scoreboard players add @s bac_advancements 1
