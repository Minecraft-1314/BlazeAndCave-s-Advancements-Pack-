execute if score reward bac_settings matches 1 run give @s minecraft:diamond 77
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +77 ","extra":[{"text":"物品.minecraft.钻石"}]}
execute if score exp bac_settings matches 1 run xp add @s 500
execute if score exp bac_settings matches 1 run tellraw @s {"color":"blue","text":" +500 ","extra":[{"text":"经验"}]}
scoreboard players add @s bac_advancements 1

execute if score trophy bac_settings matches 1 run function bc_rewards:trophy/monsters/pupil_poppers